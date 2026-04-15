// async / await
async function func1() {
  return "hello";
}
func1().then(console.log);

function func2() {
  return new Promise((reslove) => {
    reslove("hello");
  });
}
func2().then(console.log);

async function func3() {
  //await는 뒤에 오는 프로미스가 실행완료될때까지 기다림
  //async함수에서만 사용가능
  let name = await func1();
  console.log(name);
}
func3();

// 위의 코드 간단하게 고치기
const DB = [];
function saveDB(user) {
  const oldDBLength = DB.length;
  DB.push(user);
  console.log(`${user.uname} 저장 완료되었습니다.`);
  if (DB.length > oldDBLength) {
    return Promise.resolve(user);
  } else {
    return Promise.reject(new Error("저장 실패"));
  }
}

function sendEmail(user) {
  console.log(`${user.email}로 전송했습니다`);
  return Promise.resolve(user);
}

function getResult(user) {
  return Promise.resolve(`${user.uname}님 등록 완료되었습니다.`);
}

async function registerByAsync(user) {
  try {
    const savedUser = await saveDB(user);
    const emailedUser = await sendEmail(savedUser);
    const result = await getResult(emailedUser);
    return result;
  } catch (e) {
    return new Error(e);
  }
}

const myUser = { uname: "hi", email: "emem@gmail.com" };
const result = registerByAsync(myUser).then(console.log);

async function fetchMovieData(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("요청 실패 상태 코드 : " + response.status);
  }
  const data = await response.json();
  return data;
}

function validataMovieData(data) {
  if (!data.articleList || data.articleList.length === 0) {
    throw new Error("데이터가 없습니다.");
  }
}

function extractMovieInfos(articleList) {
  return articleList.map((articleList, idx) => ({
    title: articleList.title,
    rank: idx + 1,
  }));
}

function displayMovies(movieinfos) {
  for (const movie of movieinfos) {
    console.log(`[${movie.rank}위] ${movie.title}`);
  }
}

const url ="https://raw.githubusercontent.com/wapj/jsbackend/main/movieinfo.json";

async function movies() {
  try {
    const data = await fetchMovieData(url);
    validataMovieData(data);
    const movieinfo = extractMovieInfos(data.articleList);
    displayMovies(movieinfo);
  } catch (err) {
    console.error("에러 발생: ", err.message);
  }
}

movies();