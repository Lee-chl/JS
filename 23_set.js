const set = new Set([1,2,3,4,5]);
console.log(set);

// 사이즈 확인 
console.log(set.size);

// Item 추가
set.add(6);
console.log(set.size);
set.add(6);
console.log(set.size);

// 빈 Set
let set1 = new Set();
console.log(set1);

// 존재 유무 있으면 true 없으면 false
console.log(set.has(3));
console.log(set.has(6));

// 삭제 
set.delete(6);
console.log(set);

// 전부 삭제
//set.clear();
console.log(set);

// set.values() => 순회할 수 있는 형태로 반환
set.forEach((item) => console.log(item));
for(const value of set.values()){
    console.log(value);
    
}

