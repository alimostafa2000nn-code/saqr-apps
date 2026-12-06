// محمّل صغير بيخلي Node يقدر يستورد ملفات .json زي ما الباندلر بيعمل في اللعبة.
import fs from 'node:fs';
export async function load(url, context, next) {
  if (url.endsWith('.json')) {
    return { format: 'json', source: fs.readFileSync(new URL(url), 'utf8'), shortCircuit: true };
  }
  return next(url, context);
}
