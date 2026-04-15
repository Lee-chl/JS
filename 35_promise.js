const promise = new Promise((resolve, reject) => {
  const success = true;
  if (success) {
    resolve("작업성공!");
  } else {
    reject("작업 실패!");
  }
});

promise
  .then((result) => {
    console.log("성공 결과: " + result);
  })
  .catch((error) => {
    console.error("실패 결과:", error);
  });

// resolve만 있는 promise
const p = new Promise((resolve) => {
  console.log("1. Promise 실행");
  resolve(10);
});

console.log("2. 코드 계속 실행");

p.then((num) => {
  console.log("3 .then 실행: ", num);
});

// 프라미스 체이닝
const p1 = new Promise((resolve) => {
  const result = 10;
  resolve(result);
});

// 반환값 : 11 => resolve(11)을 호출하는 Promise를 생성
const p2 = p1.then((num) => num + 1);

p2.then((num) => console.log(num));

p1.then((num) => num + 1).then((num) => console.log(num)); // 위의 코드를 한줄로

// 즉시 성공 Promise
new Promise((resolve) => {
  resolve(10);
});
Promise.resolve(10);

function getData() {
  return Promise.resolve("데이터");
}

getData().then(console.log);

Promise.resolve(1)
  .then((n) => n + 1)
  .then((n) => console.log(n));

// 즉시 실패
Promise.reject("에러").catch(console.log);

function checkAge(age) {
  if (age < 19) {
    return Promise.reject("미성년자");
  }
  return Promise.resolve("통과");
}
checkAge(15).then(console.log).catch(console.log);

// promise 회원가입
const DB = [];

function saveDB(user) {
  const oldDBLength = DB.length;
  DB.push(user);
  console.log(`${user.uname} 저장 완료되었습니다.`);
  return new Promise((resolve, reject) => {
    if (DB.length > oldDBLength) {
      resolve(user);
    } else {
      reject(new Error("저장 실패"));
    }
  });
}

function sendEmail(user) {
  console.log(`${user.email}로 전송했습니다`);
  return new Promise((resovle) => {
    resovle(user);
  });
}

function getResult(user) {
  return new Promise((resolve) => {
    resolve(`${user.uname}님 등록 완료되었습니다.`);
  });
}

function registerByPromise(user) {
  const result = saveDB(user)
    .then(sendEmail)
    .then(getResult)
    .catch((err) => new Error(err));
  return result;
}

const myUser = { uname: "hi", email: "emem@gmail.com" };
const result = registerByPromise(myUser);
result.then(console.log);

// 위의 코드 간단하게 고치기
function saveDB1(user) {
  const oldDBLength = DB.length;
  DB.push(user);
  console.log(`${user.uname} 저장 완료되었습니다.`);
  if (DB.length > oldDBLength) {
    return Promise.resolve(user);
  } else {
    return Promise.reject(new Error("저장 실패"));
  }
}

function sendEmail1(user) {
  console.log(`${user.email}로 전송했습니다`);
  return Promise.resolve(user);
}

function getResult1(user) {
  return Promise.resolve(`${user.uname}님 등록 완료되었습니다.`);
}

function registerByPromise1(user) {
  const result = saveDB1(user)
    .then(sendEmail1)
    .then(getResult1)
    .catch((err) => new Error(err));
  return result;
}

const result1 = registerByPromise1(myUser);
result1.then(console.log);

// 영화 정보
const url =
  "http://raw.githubusercontent.com/wapj/jsbackend/main/movieinfo.json";

fetch(url)
  .then((response) => {
    return response.json();
  })
  .catch(() => {
    console.log("요청실패");
  })
  .then((data) => {
    if (!data) {
      throw new Error("데이터가 없습니다.");
    }
    if (!data.articleList || data.articleList.length === 0) {
      throw new Error("데이터가 없습니다.");
    }
    return data.articleList;
  })
  .catch((e) => console.log("에러 발생 : ", e.message))
  .then((articles) => {
    return articles.map((article, idx) => {
      return { title: article.title, rank: idx + 1 };
    });
  })
  .then((results) => {
    for (let movie of results) {
      console.log(`[${movie.rank}위] ${movie.title}`);
    }
  })
  .catch((e) => console.log("<<에러발생>> ", e.message));

// 더 쉽게 써보기
fetch(url)
  .then((res) => res.json())
  .catch((e) => console.log("요청 실패: ", e.message))
  .then((data) => {
    if (!data || !data.articleList || data.articleList.length === 0) {
      throw new Error("데이터 없음");
    }
    return data.articleList;
  })
  .catch((err) => console.log("[에러 발생] ", err.message))
  .then((articles) =>
    articles.map((article, idx) => ({ title: article.title, rank: idx + 1 })),
  )
  .then((article) => {
    for (let movie of article) {
      console.log(`[${movie.rank}위] ${movie.title}`);
    }
  })
  .catch((e) => console.log("[에러에러 : ]", e.message));
