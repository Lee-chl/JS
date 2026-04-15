console.log(true && 'hello'); // 'hello'
console.log(false && 'hello'); // false

console.log(true || 'hello'); // true
console.log(false || 'hello'); // 'hello'

// 사용자가 이름을 입력하지 않았을 때 (null 또는 undefined )기본 값 할당
let userName = '';
let displayName = userName || 'Guest';

console.log(displayName);

// 값 존재 시
userName = 'Wizard';
displayName = userName || 'Guest';
console.log(displayName);

let isLoggedIn = true;
let userProfile = {name:'Alice'};

// 사용자가 로그인 했을 때만 이름 출력
isLoggedIn && console.log(userProfile.name);

// 로그인 안했다면 아무일도 일어나지 않음
isLoggedIn = false;
isLoggedIn && console.log(userProfile.name);



