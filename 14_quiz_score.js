function gradeScore(score){
    let result ;
    if(score >= 90){
        result = 'A';
    }else if(score >= 80){
        result = 'B';
    }else if(score >= 70){
        result = 'C';
    }else if(score >= 60){
        result = 'D';
    }else{
        result = 'F';
    }
    console.log(`${result}입니다.`);
}

gradeScore(91);
gradeScore(90);
gradeScore(89);
gradeScore(80);
gradeScore(79);
gradeScore(70);
gradeScore(69);
gradeScore(60);
gradeScore(59);
gradeScore(50);
