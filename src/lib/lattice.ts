import { couponDates } from "./models";
import type { Discount, Side } from "./models";

type Transition = { targets: [number, number, number]; probabilities: [number, number, number]; discount: number };
export type ExerciseNode = { time: number; rate: number; exercise: number; continuation: number; take: boolean };
const DT = 0.25;

export function bermudan(curve: Discount, start: number, end: number, strike: number,
  notional: number, side: Side, meanReversion: number, sigma: number) {
  const last = Math.round(end / DT);
  const index = (time: number) => Math.round(time / DT);
  const variance = sigma ** 2 * (-Math.expm1(-2 * meanReversion * DT)) / (2 * meanReversion);
  const dx = Math.sqrt(3 * variance);
  const decay = Math.exp(-meanReversion * DT);
  const layers: Map<number, Transition>[] = [];
  const shifts: number[] = [];
  let statePrices = new Map([[0, 1]]);
  let calibrationError = 0;
  for (let step = 0; step < last; step++) {
    const unshiftedBond = [...statePrices].reduce((sum, [j, pv]) => sum + pv * Math.exp(-j * dx * DT), 0);
    const shift = Math.log(unshiftedBond / curve((step + 1) * DT)) / DT;
    shifts.push(shift);
    const layer = new Map<number, Transition>();
    const nextPrices = new Map<number, number>();
    for (const [j, pv] of statePrices) {
      const mean = j * decay;
      const center = Math.round(mean);
      const offset = mean - center;
      const secondMoment = 1 / 3 + offset * offset;
      const targets: Transition["targets"] = [center - 1, center, center + 1];
      const probabilities: Transition["probabilities"] = [
        (secondMoment - offset) / 2, 1 - secondMoment, (secondMoment + offset) / 2,
      ];
      const discount = Math.exp(-(j * dx + shift) * DT);
      layer.set(j, { targets, probabilities, discount });
      targets.forEach((target, k) => nextPrices.set(target, (nextPrices.get(target) ?? 0) + pv * discount * probabilities[k]));
    }
    calibrationError = Math.max(calibrationError, Math.abs([...nextPrices.values()].reduce((sum, pv) => sum + pv, 0) - curve((step + 1) * DT)));
    layers.push(layer);
    statePrices = nextPrices;
  }

  const bondValues = new Map<number, Map<number, number>[]>();
  const stepBack = (step: number, next: Map<number, number>) => new Map([...layers[step]].map(([j, transition]) => [
    j, transition.discount * transition.targets.reduce((sum, target, k) => sum + transition.probabilities[k] * (next.get(target) ?? 0), 0),
  ]));

  const exerciseDates = Array.from({ length: Math.ceil(end - start) }, (_, i) => start + i).filter((t) => t < end);
  const exerciseSteps = new Set(exerciseDates.map(index));
  for (const maturity of new Set(exerciseDates.flatMap((date) => couponDates(date, end).map(({ to }) => index(to))))) {
    const values: Map<number, number>[] = [];
    const terminalStates = maturity === last ? statePrices : layers[maturity];
    values[maturity] = new Map([...terminalStates.keys()].map((j) => [j, 1]));
    for (let step = maturity - 1; step >= 0; step--) values[step] = stepBack(step, values[step + 1]);
    bondValues.set(maturity, values);
  }

  const exerciseAt = (step: number, j: number) => {
    const bond = (maturity: number) => bondValues.get(index(maturity))![step].get(j)!;
    const annuity = couponDates(step * DT, end).reduce((sum, { to, accrual }) => sum + accrual * bond(to), 0);
    return Math.max(0, notional * side * (1 - bond(end) - strike * annuity));
  };

  let values = new Map<number, number>();
  const nodes: ExerciseNode[] = [];
  const european: { time: number; pv: number }[] = [];
  for (let step = last - 1; step >= 0; step--) {
    values = stepBack(step, values);
    if (!exerciseSteps.has(step)) continue;
    const oneExercise = new Map<number, number>();
    for (const [j, continuation] of values) {
      const exercise = exerciseAt(step, j);
      const take = exercise > continuation + 1e-7;
      const time = step * DT;
      nodes.push({ time, rate: j * dx + shifts[step], exercise, continuation, take });
      oneExercise.set(j, exercise);
      if (take) values.set(j, exercise);
    }
    let europeanValues = oneExercise;
    for (let previous = step - 1; previous >= 0; previous--) europeanValues = stepBack(previous, europeanValues);
    european.push({ time: step * DT, pv: europeanValues.get(0) ?? 0 });
  }

  return { pv: values.get(0) ?? 0, nodes, european: european.reverse(), calibrationError,
    tree: layers.map((layer, step) => ({ time: step * DT, nodes: [...layer].map(([j, info]) => ({
      j, rate: j * dx + shifts[step], targets: info.targets,
    })) })),
  };
}
