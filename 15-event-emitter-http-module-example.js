const http = require ('http')


//const server = http.creatServer((req, res) => { 
//     res.end('Welcome')
// })

//Using Event Emitter API
const Server = http.createServer()

//emits request event


Server.on('request', (req, res) => { 
    res.end('Welcome')
})


Server.listen(5000)