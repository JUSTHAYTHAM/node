const EventEmitter = require('events');

const customEmitter = new EventEmitter()


customEmitter.on('response', (name, id)=>{
    console.log(`data received from ${name}, who is ${id}`)
})
customEmitter.on('response', ()=>{
    console.log(`some other logic here`)
})

customEmitter.emit('response', 'haytham', 22)