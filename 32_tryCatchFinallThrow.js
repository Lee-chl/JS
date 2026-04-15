try{
    // 실행할 코드
}catch(error){
    // 에러 발생 시 실행
}

try{
    console.log(a); // a는 정의되 않음
    
}catch(error){
    console.log('에러발생'+ error);
    
}

try{
    console.log('실행');
}catch(error){
    console.log(error);
    
}finally{
    console.log('무조건 실행');
}

try{
    throw new Error('문제 발생');
}catch(error){
    console.log(error.message);
    
}

function checkAge(age){
    if(age < 18){
        throw new Error('미성년자');
    }
    return '통과';
}

try{
    checkAge(15)
}catch(error){
    console.log(error);
    
}