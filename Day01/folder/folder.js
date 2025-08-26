const promptSync = require("prompt-sync"); // prompt-sync 라이브러리 사용하겠다.
const prompt = promptSync(); // prompt라는 이름으로 초기화

const name = prompt("what's your name?");
console.group(`hello, ${name}!`);

setTimeout(() => {
  console.log("프로그램 종료!");
}, 10000);
