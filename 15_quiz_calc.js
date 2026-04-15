function calc(num1,operator,num2){
    let result;
    switch(operator){
        case '+':
            result = `${num1 + num2}`;
            break;
        case '-':
            result = `${num1 - num2}`;
            break;
        case '*':
            result = `${num1 * num2}`;
            break;
        case '/':
            result = `${num1 / num2}`;
            break;
        default:
            result = '없는 사칙연산자';
    }
    return `${num1} ${operator} ${num2} = ${result}`
}

console.log(calc(9,'*',3));
console.log(calc(7,'+/',7));

const calculator = calc;
console.log(calculator(2,'+',3));
console.log(calc(2,'+',3));