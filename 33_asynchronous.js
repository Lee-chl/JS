console.log('1');
setTimeout(()=>{
    console.log('2');
}, 1000);
console.log('3');


function sayHello(name){
    return `Hello ${name}`;
}
let v = function(name){
    return `Hello ${name}`;
}

let v1 = (name) =>`Hello ${name}`;

function asyncTest(name,callback){
    console.log('타이머 시작');
    setTimeout(() => {
        console.log(callback(name));
    },3000); // 3
}

function doOtherthing(){
    for(let i=0;i<300;i++){
        console.log(`${i}번째 처리`);
    }
}
asyncTest('뷔',sayHello);
doOtherthing();