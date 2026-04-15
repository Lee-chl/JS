function sum(num1,num2){
    return num1 + num2;
}

function sub(num1,num2){
    return num1 - num2;
}

function multiply(num1,num2){
    return num1 * num2;
}

function divide(num1,num2){
    return num1 / num2;
}

function calc2(num1,num2,callback){
    console.log(callback(num1,num2));
}

calc2(5,7,sum);
calc2(9,7,sub);
calc2(5,7,divide);
calc2(5,7,multiply);

calc2(1,2,(num1,num2) => {
    return num1 - num2;
});

calc2(3,4,(num1,num2) => {
    return num1 + num2;
});

calc2(3,4,(num1,num2) => {
    return num1 / num2;
});
calc2(3,4,(num1,num2) => num1 * num2);
calc2(3,4,(num1,num2) => {
    return num1 % num2;
});