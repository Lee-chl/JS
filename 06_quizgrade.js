let score = 75;
let grade;

if(score >=90){
    grade = 'A';
}else if(score >= 80){
    grade = 'B'
}else if(score >= 70){
    grade = 'C'
}else if(score >= 60){
    grade = 'D'
}else{
    grade = 'F'
}
console.log(`학생의 grade는 ${grade}입니다.`);