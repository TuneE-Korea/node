// 용돈기입장 프로그램 만들기 (데이터 휘발 안되도록)
// 5월 1일: 30000원
// 5월 2일: 15000원 처럼...

const promptSync = require("prompt-sync");
const prompt = promptSync();
const fs = require("fs");
const data = fs.readFileSync("test.txt", "utf-8");

const userMonth = prompt("몇 월? :");
const userDay = prompt("몇 일? :");
const userMoney = prompt("얼마? :");
const sentence = `${userMonth}월 ${userDay}일: ${userMoney}원`;
const newData = data + "\n" + sentence;
fs.writeFileSync("test.txt", newData);
