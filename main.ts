input = process.env.MAKEFUN_INPUT_DIR || '/input';
output = process.env.MAKEFUN_OUTPUT_DIR || '/output';
file = require('fs').readdirSync(input)[0];
require('fs').writeFileSync(output + '/' + file.slice(0, -2) + 'out', require('fs').readFileSync(input + '/' + file, 'utf8').replace(/.*\n/, '').replace(/(.)\1*/g, m => m.length + m[0]));
