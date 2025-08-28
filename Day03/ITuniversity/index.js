const promptSync = require("prompt-sync");
const prompt = promptSync();
const { createClient } = require("@supabase/supabase-js");
const URL = "https://cupxxfssmpohhkfwbqtu.supabase.co";
// KEY값은 공개 x
const supa = createClient(URL, KEY);

// 등록학생 현황 확인
const selectStudent = async () => {
  console.log("program start!");
  const { data } = await supa.from("university").select("*");
  console.table(data);
  console.log("program end!");
};

// 학생 등록
const enrollStudent = async () => {
  console.log("program start!");

  const studentid = prompt("input studentID of new student :");
  const name = prompt("input name of new student :");
  const admissionyear = prompt("input admissionYear of new student :");
  const major = prompt("input major of new student :");
  const dismissal = prompt("input dismissal count of new student :");

  const result = await supa
    .from("university")
    .insert({ studentid, name, admissionyear, major, dismissal: 0 });
  console.log(result);

  console.log("program end!");
};

// 옵션 설정
const userChoice = +prompt(
  "원하는 메뉴를 입력하세요. (1.등록, 2.학생현황 조회): "
);
if (userChoice == 1) {
  enrollStudent();
} else if (userChoice == 2) {
  selectStudent();
  setTimeout(() => {
    console.log("10초 후 종료");
  }, 10000);
} else if (userChoice == 0) {
  console.log("뭐함?");
} else {
  console.log("1, 2 중에서 고르세요.");
}
