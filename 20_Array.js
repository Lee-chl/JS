/* Array 선언과 초기화 */
// 배열 = 순서 중요 / 집합 = 중복 되지 않음, 순서 무 중요 / 맵 = 키와 값 연관 
const number = [1,2,3,4,5];
console.log(number[0]);

let array = new Array(2); //Size
console.log(array);

array = new Array(1,2,3,4,5);
console.log(array);

/* item 갯수 수정,추가,삭제 */
console.log(number.length);

number[3] = -4;
number[5] = 7; // 추가
console.log(number.length,number);

number[8] = 7;
console.log(number.length,number);

// item 삭제
delete number[1];
console.log(number.length,number); 

let bts1 = ['진','슈가','제이홉','RM'];
console.log(bts1);
let bts2 = new Array('지민','뷔','정국');
console.log(bts2);
console.log(bts1.indexOf('슈가'));
console.log(bts2.indexOf('슈가'));

console.log(bts1.includes('RM'));
console.log(bts2.includes('지민'));

/* 추가 삭제 */
bts1.push('박보검'); // 맨 뒤에 추가
console.log(bts1);
console.log(bts1.length);
bts1.unshift('이도현'); // 맨 앞에 추가
console.log(bts1);

let first = bts1.shift(); // 첫 번째 아이템 삭제
console.log(bts1);
console.log(first);
let last = bts1.pop() // 마지막 아이템 삭제
console.log(last);
console.log(bts1);

// 특정한 index에서 count 만큼 삭제 splice(index,count)
const deleted = bts1.splice(1,1);
console.log(bts1);
console.log(deleted);
// 특정한 index에서 추가 splice(index,count)
bts1.splice(1,0,'박보검','이도현');
console.log(bts1);

// 일 부분으로 새로운 배열을 만듦
let bts3 = bts1.slice(0,2);
console.log(bts3);
console.log(bts1);

bts3 = bts1.slice(-1); // - 붙으면 뒷 쪽 부터
console.log(bts3);
bts3 = bts1.slice(-3);
console.log(bts3);

/* 배열 합치기, 역순 , 배열을 문자열로 합하기(join() ()안에 구분자) */
const bts = bts1.concat(bts2);
console.log(bts);

// 역순 배열
const rbts = bts.reverse();
console.log(rbts);

// 배열을 문자열로 합하기
let members = bts.join(', ');
console.log(members);

/*  sort */
const fruits = ['Banana','Orange','Apple','Mango'];
fruits.sort();
console.log(fruits);
// output: ['Apple','Banana','Mango','Orange'];

const numbers = [40,100,1,5,25,10];
numbers.sort();
console.log(numbers);
// output : [1,10,100,25,40,5];

// 오름차순 정렬 (n1-n2 >0 이면 자리 바꿈)
numbers.sort(function(n1,n2){return n1 -n2});
console.log(numbers);
// output: [1,5,10,25,40,100]

//내림차 순 정렬
numbers.sort((n1,n2)=>n2-n1);
console.log(numbers);
// output: [100,40,25,10,5,1]

/* 객체에서 정수 정렬 */
const items = [
    {name:'Apple',price: 50},
    {name:'Banana',price:10},
    {name:'Mango',price:30},
];

// item의 가격을 기준으로 정렬
items.sort((a,b) => a.price - b.price);
console.log(items);
items.sort((a,b)=> b.price - a.price); // 내림차 순
console.log(items);

// 문자열 비교
items.sort((n1,n2)=> n1.name.localeCompare(n2.name));
console.log(items);
items.sort((n1,n2)=> n2.name.localeCompare(n1.name));
console.log(items);

// Array 순회
const bts4 = ['RM','진','슈가','제이홉','지민','뷔','정국'];
for(let i=0; i< bts4.length;i++){
    console.log(bts4[i]);
}

// for~of 사용
for (let member of bts4){
    console.log(member);
}

// for each 사용
bts4.forEach((member,index,array) => {
    console.log(`전체 ${array.length}명 중에 ${index}번째 멤버 ${member}입니다.`);
});

/* map */
const nums = [1,2,3,4,5]
// 고차원 함수인 map은 함수를 인자로 받음
const doubled = nums.map((num) => {
    return num *2;
});

console.log(doubled);
// 출력: [2,4,6,8,10]

/* filter() 걸러줌 */
const evenNumbers = nums.filter((num) =>{
    // 결과가 true면 통과
    return num % 2 ===0;
})
console.log(evenNumbers); // 출력: [2,4]

/* reduce */
const sum = nums.reduce((accumulator,currentValue) => {
    return accumulator + currentValue;
},0); // 초기값 
console.log(sum); // 출력: 15