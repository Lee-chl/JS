let num1 = 5
let num2 = 3
console.log(-num1);
console.log(num1 + num2);
console.log(num1 - num2);
console.log(num1 * num2);
console.log(num1 /num2); // 실수로 나온다 
console.log(num1 % num2);

/* 비교 연산자 */
console.log("------비교 연산자------");
console.log(123 == 123);
console.log(123 =='123');
console.log(123 === '123');

console.log(123 != 123);
console.log(123 != '123');
console.log(123 !== '123');
console.log(123 !== 123);

/* 논리 연산자 */
console.log("------비교,논리 연산자------");
let num5 = 5;
let num6 = 3;
let num7 = 2;

console.log(num5 > num6 && num6 > num7);
console.log(num5 == num6 && num5 > num6);
console.log(num5 == num6 || num5 > num6);

console.log(num5-num6 > num6 - num7 && num6 == 0);
console.log(num5 + num6 > num7 || num7 > 0);

/* 대입,증가 연산자 */
console.log("------대입,증가 연산자------");
let num = 0;
console.log(num);
num++
console.log(num);
num--;
console.log(num)
num = 1;
console.log(num++);
num = 1;
console.log(++num);
num1 = num++;
console.log(num1);
console.log(num);

/* 삼항 조건 연산자 */
console.log("------삼항 조건 연산자------");
const age = 20;
const result = age > 19? '성인입니다':'미성년자입니다';
console.log(result);
