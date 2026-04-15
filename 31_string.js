const str = 'JavaScript';

console.log(str.length);
console.log(str.toUpperCase());
console.log(str.toLowerCase());
console.log(str.includes('script'));// 포함 여부(대소문자 구분)
console.log(str.includes('Java'));
console.log(str.startsWith('java'));// 시작하는 문자열 뭔지 확인 (대소문자 구분) true/false
console.log(str.endsWith('Script')); // 끝 문자열이 뭔지 확인 (대소문자 구분) true/false
console.log(str.indexOf('a'));
console.log(str.indexOf('z')); // 인덱스 없으면 -1 나옴
console.log(str.slice(0,4));
console.log(str.slice(4)); //  4부터 쭈루룩 가져오기 음수시 뒤에서부터 가져온다.
console.log(str.replace('Java','java'));

const str1='a,b,c';
const arr = str1.split(','); // 배열로 리턴
console.log(arr);
const str2 = '  hello   '; 
console.log(str2.trim());// 공백 제거
const str3 = 'ha'; 
console.log(str3.repeat(3)); // 숫자만큼 반복
const str4 = 'hello';
console.log(str4.charAt(1)); // 해당 인덱스 번호에 있는 글자 출력 
