const path = require('path');
const { db } = require(path.join(__dirname, '..', 'db'));

const countArg = process.argv[2];
const prefixArg = process.argv[3];
const count = Math.min(Math.max(parseInt(countArg || '20', 10), 1), 500);
const prefix = String(prefixArg || 'MP-').slice(0, 8);

const codes = db.generateCodes(count, prefix, '命令行生成');

console.log(`已生成 ${count} 个密码（每个可测 3 次）：`);
console.log(codes.join('\n'));
