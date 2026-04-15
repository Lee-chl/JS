const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const result = nums
  .filter((num) => {
    return num % 3 === 0;
  })
  .map((num) => {
    return num * 2;
  })
  .reduce((prevNum, currentNum) => {
    return prevNum + currentNum;
  }, 0);

// const doubled = condition.map((num) =>{
//     return num * 2;
// })

// const result = doubled.reduce((num1,num2)=>{
//     return num1 + num2;
// },0);

console.log(result);

const total = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  .filter((num) => {
    return num % 3 === 0;
  })
  .map((num) => {
    return num * 2;
  })
  .reduce((prevNum, currentNum) => {
    return prevNum + currentNum;
  }, 0);
console.log(total);
