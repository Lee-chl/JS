let age = 0;
while(age < 5){
    console.log(`${age}살입니다.`);
    age +=1;
}

// 횟수,변화가 중요하면 for , 조건이 중요하면 whlie

/* 중첩 while문 */
age =0;
let num = 0;
while(age <5){
    while(num < 10){
        console.log(`${age}살입니다.`);
        num +=1;
    }
    num =0;
    age +=1;
}

/* do while 문 */
num = 0;
do{
    num +=1;
    console.log(num); 
}while(num<10); 

age = 0;
while(age < 5){
    age +=1;
    if(age === 2){
        continue;
    } 
    console.log(`${age}살입니다.`);
}

age = 0;
while(age < 5){
    age +=1;
    if(age === 2){
        break;
    }
    console.log(`${age}살입니다.`);
}