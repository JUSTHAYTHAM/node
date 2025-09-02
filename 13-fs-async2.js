const { readFile,writeFile } = require('fs')
const util = require('util')

const encoding = ' utf8'.trim()


const readFilePromise = util.promisify(readFile)
const writeFilePromise = util.promisify(writeFile)

const start = async () => { 
    try {
        const first = await readFilePromise('./content/first.txt', encoding)
        const second = await readFilePromise('./content/second.txt', encoding)
        await writeFilePromise('./content/result-mind-grenade.txt',`THIS IS AWESOME : ${first} ${second}`)
        console.log(first, second)
    } catch (error) { 
        console.log(error)
    }
    }

start()


// readFile('./content/fist.txt', encoding, (err, data) => { 
//     if (err){
//         return;
//     } else {
//         console.log(data)
//     }
// })
