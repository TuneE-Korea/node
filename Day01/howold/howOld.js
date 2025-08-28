// quiz
// howOld.js
// 유저에게 몇 살인지 물어보고, ~~년생 이시군요! 나오는 프로그램(exe) 작성

const promptSync = require("prompt-sync"); // prompt-sync 라이브러리 사용하겠다.
const prompt = promptSync(); // prompt라는 이름으로 초기화
const time = new Date();
const nowYear = time.getFullYear();
const userAge = prompt("How old are you?:");
console.log(`${nowYear + 1 - userAge}년생이시군요!`);

prompt("Enter any key if you want to exit this program.");
setTimeout(() => {
  console.log("프로그램 종료!");
}, 10000);
