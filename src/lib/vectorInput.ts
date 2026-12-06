import type {Field} from './catalog';
export function parseVector(text:string,fields:Field[]):{values:number[]}|{error:string}{
  if(text.length>5000)return {error:'The pasted list is too long.'};
  const tokens=text.trim().split(/[,;\s]+/).filter(Boolean);
  if(tokens.length!==fields.length)return {error:`Enter exactly ${fields.length} numbers, separated by spaces, commas or newlines.`};
  const values:number[]=[];
  for(let i=0;i<tokens.length;i++){
    if(!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(tokens[i]))return {error:`Value ${i+1} is not a valid number. Use decimal points and omit percent signs.`};
    const value=Number(tokens[i]),field=fields[i];
    if(!Number.isFinite(value)||value<field.min||value>field.max)return {error:`Value ${i+1} must be between ${field.min} and ${field.max}.`};
    const digits=field.step.toString().split('.')[1]?.length??0;
    values.push(Math.max(field.min,Math.min(field.max,Number((Math.round((value-field.min)/field.step)*field.step+field.min).toFixed(digits)))));
  }
  return {values};
}
