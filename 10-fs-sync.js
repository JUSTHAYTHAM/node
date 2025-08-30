const { readFileSync, writeFileSync } = require('fs')

const encoding = ' utf8'.trim();


const first = readFileSync('./content/first.txt', encoding )
const second = readFileSync('./content/second.txt', encoding)

console.log(first, second)

writeFileSync(
    './content/result-sync.txt',
    `Here is the result : ${first}, ${second}`, 
    { flag: 'a'}
)