function Person2(name, age) {
  this.name = name;
  this.age = age;
}
Person2.prototype.greet = function () {
  console.log(`안녕 나는 ${this.name}야!`);
};
Person2.prototype.hometown = "제주도";

function Student(name, age, major) {
  Person2.call(this, name, age); // 부모 생성자 호출
  this.major = major;
}

Student.prototype = Object.create(Person2.prototype);
Student.prototype.constructor = Student;
Student.prototype.study = function() {
  console.log(`${this.name}은 ${this.major}를 공부한다.`);
};
const s1 = new Student("양관식", 20, "컴퓨터공학");
s1.greet(); // 부모 메서드
s1.study(); // 자식 메서드