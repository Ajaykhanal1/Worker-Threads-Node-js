const {Worker}= require('worker_threads');
console.log('Main thread started..');

const worker = new Worker('./worker.js');

worker.on('message',(result)=>{
    console.log('Result from worker : ', result);
});

console.log('Main thread still free...');