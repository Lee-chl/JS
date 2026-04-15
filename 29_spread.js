const arr1 = [1,2,3];
const arr2 = [...arr1];
console.log(arr2);

const person = {name:'RM',age:22};
const copy = {...person};
console.log(copy);

const user = {name:'aa',age:22};
// user 속성 가져오는 데 몇개는 내가 바꿀거야(속성 값을)
const newUser = {...user,age:20};
console.log(newUser);
