const user = {
    name: 'RM',
    age: 30,
};

// 기존 방식
const name1 = user.name;
const age2 = user.age;

// 객체 분해 방식 
const {name,age} = user; // user 속성에 필요한 부분만 꺼내면 된다 (속성명 해서)

console.log(name);
console.log(age);

// 별칭
const {name:userName,age:userAge} = user;
console.log(userName);
console.log(userAge);

// 매개변수
function userInfo(user){
    console.log(`${user.name} - ${user.age}`);
}
userInfo({name: 'RM', age: 30});

function printUser({name,age}){
    console.log(`${name} - ${age}`);
}

printUser({name:'RM',age: 30});