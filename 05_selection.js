const adult= 19;
let age = 15;

if(age < adult){
    console.log("성인이 아니네요");
}else{
    console.log("성인이네요")
}

// 중첩 IF 문
let gender = 'male';
if(age < adult){
    if(gender === 'male'){
        console.log('당신은 미성년자 남성이네요')
    }else{
        console.log('당신은 미성년자 여성이네요')
    }
}

// and 조건 + if문
let isLoggedIn = true
let token = 0

if(isLoggedIn && token){
    console.log('로그인 상태입니다.')
}else if(isLoggedIn && !token){
    console.log('토큰이 없습니다.')
}else{
    console.log('로그인이 필요합니다.')
}

// or 조건 + if문
age = 15;
let isMember = false;

if(age < 18 || isMember){
    console.log('할인 대상입니다.');
}else{
    console.log('할인 대상이 아닙니다.');
}

// 다중 선택문
const browser = '크롬';
let browserName;

if(browser === 'Edge'){
    browserName = '엣지';
}else if(browser === 'Safari'){
    browserName = '사파리'
}else if(browser === '크롬'){
    browserName = '크롬';
}else{
    browserName = '알려지지 않는 브라우저';
}
console.log(`브라우저명은 ${browserName}입니다.`);

// 다중 선택문 (Switch case)
let menu = 1;
switch(menu){
    case 1:
        console.log('아메리카노');
        break;
    case 2:
        console.log('카페라떼');
        break;
    case 3:
        console.log('카푸치노');
        break;
    default:
        console.log('없는 메뉴입니다.');
}

let browser1 = 'Safari'
let browserName1;
switch(browser1){
    case 'Edage':
        browserName1='엣지';
        break;
    case 'FF':
        browserName1='파이어폭스';
        break;
    case 'Chrome':
        browserName1 = '크롬';
        break;
    case 'Opera':
        browserName1 = '오페라';
        break;
    case 'Safari':
        browserName1 = '사파리';
        break;
    default:
        browserName1 = '알려지지 않는 브라우저';
}
console.log(`브라우저명은 ${browserName1}입니다.`);

// Truthy - Falsy : 0과 null, NaN, undefined, '' 은 false  
console.log(`true is ${Boolean(true)}`);
console.log(`false if ${!!false}`);
console.log(`0 is ${Boolean(0)} `);
console.log(`-0 is ${Boolean(-0)}`);
console.log(`1 is ${Boolean(1)}`);
console.log(`-1 is ${Boolean(-1)}`);
console.log(`'' is ${Boolean('')}`);
console.log(`'0' is ${Boolean('0')}`);
console.log(`'false' if ${Boolean('false')}`);
console.log(`null is ${Boolean(null)}`);
console.log(`undefinde is ${Boolean(undefined)}`);
console.log(`NaN is ${Boolean(NaN)}`);
console.log(`[] is ${Boolean([])}`);
console.log(`{} is ${Boolean({})}`);