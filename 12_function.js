function sayHello(){
    console.log('Hello');
}
sayHello(); 

function sayHello1(name){
    console.log(`Hello ${name}`);
}

sayHello1('World!');
sayHello1(1);

function sayHello2(name){
    return `Hello ${name}`;
}
/* 반환 */
let greetings = sayHello2('RM');
console.log(greetings);
console.log(sayHello2('morning'));

function add(num1,num2){
    return num1 + num2;
}

let result = add(5,4);
console.log(result);

/* 반환 값 */
function sayHello3(name){
    console.log('함수시작');
    return;
    console.log('실행안됨');
}
greetings = sayHello3('RN');
console.log(greetings);

const sayHello4 = sayHello;
sayHello4();
sayHello();

/* 함수형 매개변수 */
function sayHi(name){
    console.log(`hi ${name}`);
}

function sayHello(name){
    console.log(`hello ${name}`);
}

function greet(name,callback){
    console.log(name);
    callback(name);
}

greet('깐부',sayHi);
greet('선생님',sayHello);

// 함수 선언문
function add1(n1,n2){
    return n1 + n2;
}
console.log(add1(1, 2));

// 함수 표현식
let add2 = function(n1,n2){
    return n1 +n2;
}
console.log(add2(1, 2));

// 화살표 함수 : 한번만 사용하기 위해서 하는데 !!보통 매개변수로 메서드 받을때만 사용 
let add3 = (n1,n2) => {
    return n1 + n2;
}
console.log(add3(1, 2));

// 함수바디가 한 줄이면 자동 return,{} 같이 생략 가능 but 객체 일 경우 ()로 감싸야한다.
const getUser = () =>({name:'son'})