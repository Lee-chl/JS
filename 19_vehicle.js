class Vehicle{
    constructor(speed){
        this.speed = speed;
    }
    speedUp(){
        this.speed+=10;
    }
    speedDown(){
        this.speed-=10;
    }
    info(){
        console.log(`현재 속도는 ${this.speed}`);
    }
}

const vehicle1 = new Vehicle(10);
vehicle1.info();
vehicle1.speedUp();
vehicle1.speedUp();
vehicle1.speedUp();
vehicle1.speedDown();
vehicle1.info();

/* 상속 구현 */
class Car extends Vehicle{
    constructor(speed,wheels,seats){
        super(speed);
        if(wheels){
            this.wheels = wheels;
        }else{
            this.wheels = 4;
        }
        
        this.seats = seats;
    }
    drive(){console.log(`현재 속도는 ${this.speed}로 운행`)}
}

const car = new Car(100,4,4);
car.speedUp();
console.log(car.speed);
car.drive();

class Truck extends Car{
    constructor(speed,wheels,seats){
        super(speed,seats,wheels);
        this.loadage = 0;
    }
    load(){
        console.log(`${this.loadage} load`);
    }
    unload(){
        this.loadage = 0;
        console.log(`unload`);
    }
}

const truck = new Truck();
truck.load();
truck.loadage = 1;
truck.load();
truck.unload();
