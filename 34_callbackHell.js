const DB = [];

function save2DB(user,callback){
    DB.push(user);
    console.log(`${user.name}님 데이터베이스에 저장이 완료되었습니다.`);
    return callback(user);
}

function sendEmail(user,callback){
    console.log(`${user.email}으로 이메일 전송 완료 `);
    return callback(user);
}

function getResult(user){
    return `${user.name}님 회원가입에 성공하였습니다.`;
}

function register(user){
    return save2DB(user,(user) => {
        return sendEmail(user,(user) =>{
            return getResult(user);
        });
    });
}
const result = register({name:'hi',email:'adf@gmail.com'});
console.log(result);