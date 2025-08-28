const time = new Date();
const h = time.getHours();
const m = time.getMinutes();
const s = time.getSeconds();
console.log(`현재 시간은 ${h}시 ${m}분 ${s}초 입니다.`);

// setTimeout(콜백함수 , 시간) -> 입력된 만큼의 시간이 걸리고 콜백함수 안의 내용이 실행
// setTimeout(() => {
//   console.log("프로그램 종료!");
// }, 10000);

// 쉬는 시간까지 얼마 남았는지 알려주는 프로그램
// break.js
// 쉬는 시간까지 00분 00초 남았습니다.
