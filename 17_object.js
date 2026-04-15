// 객체 리터럴 = 리터럴은 값
const human = {
    name: '라일랜드', // 객체의 속성
    age:30,
};

// 객체 내부의 속성에 접근할 때는 '.', 또는 ["속성명"]을 사용
human.age = 20;
human['name'] = '그레이스';
console.log(human.name,human['age']);

const eridian = {
    name:'로키',
    age:30,
    greet: function(){
        // this는 현재 object 자신 의미 (호출방식에 따라 다름)
        console.log(`안녕 나는 ${this.age}살 ${this.name}`);
    },
    goodbye(){ // method 축약표현
        console.log('good bye');
    },
};

eridian.greet();
eridian.goodbye();

/* 객체에 속성 추가 삭제 */
human.job = 'teacher';
console.log(human.job);

human.info = function(){
    console.log(`이름은 ${this.name}이고, 직업은 ${this.job}이다.`);
};
human.info();

//속성 삭제
delete human.age;
console.log(human.age);

/* 생성자 함수 */
// new는 빈 객체, 프로토타입이 누군지 알려준다. 생성자 함수는 이름을 첫번째가 대문자여야한다.

function Person(name,age){
    this.name = name;
    this.age = age;
    this.greet = function(){
        console.log(`안녕 나는 ${this.name}`);
    };
}

const person1 = new Person('양관식',20);
const person2 = new Person('오애순',20);
console.log(person1);
console.log(person2);
console.log(person1.name,person1.age);
person2.greet();


function Student(name,number,phone,address){
    this.name = name;
    this.number = number;
    this.phone = phone;
    this.address = address;
    this.greet = function(){
        console.log(`${this.name}학생의 학번은 ${this.number} 이고, 폰 번호는 ${this.phone} 주소는 ${this.address}`);
    }
}

const student1 = new Student('이이',21312,'01033333333','서울시');
student1.greet();
