const time = new Date();
const now_m = time.getMinutes();
const now_s = time.getSeconds();
const answr =
  now_m < 50
    ? console.log(
        `쉬는 시간까지 남은 시간은 ${49 - now_m}분 ${60 - now_s}초 입니다.`
      )
    : console.log("쉬는 시간입니다.");

setTimeout(() => {
  console.log("프로그램 종료!");
}, 10000);
