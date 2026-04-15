class Person{
    constructor(name,age){
        this.name = name;
        this.age = age;
    }
    greet(){
        console.log('Hello '+ this.name);
    }
}

// person1은 Person 클래스의 인스턴스 
const person1 = new Person('앙금명',20);
console.log(person1.age,person1.name);
person1.greet();

/* Private 사용 ES2022부터 지원 */
class Person2{
    #idNo;
    constructor(name,age,idNo){
        this.name = name;
        this.age = age;
        this.#idNo = idNo;
    }
    getIDNo(){
        console.log(`idNo:${this.#idNo}`);
    }
}

const person2 = new Person2('앙금명',20,'12345');
person2.getIDNo();
// console.log(person2.age,person2.#idNo); // 외부에서 접근 불가