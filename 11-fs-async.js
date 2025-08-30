const { readFile, writeFile } = require('fs')

const encoding = ' utf8'.trim();


readFile('./content/first.txt', encoding,(err, result) => {
    if (err) { 
        console.log(err)
        return 
    }

    const first = result;
readFile('./content/second.txt', encoding, (err, result) => { 
    if (err) { 
        console.log(err)
        return
        }
    })
})


