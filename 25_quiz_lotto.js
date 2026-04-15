// 1~ 45 개중 6개 중복 안됨

// const array =[...set] // spread 연산자 = ... set안에 있는 걸 넣어준다.

let array_lotto = function () {
  const array = [];
  while (array.length < 6) {
    let n1 = Math.floor(Math.random() * 45) + 1;
    
    if (!array.includes(n1)) {
      array.push(n1);
    }
  }
  array.sort((n1, n2) => n1 - n2);
  return array;
};

let set_lotto = function () {
  const set1 = new Set();
  while (set1.size < 6) {
    set1.add(Math.floor(Math.random() * 45) + 1);
  }
  
  let array1 = [... set1]
  array1.sort((n1,n2) => n1 - n2);
  return array1;
};

console.log(array_lotto());
console.log(set_lotto());
