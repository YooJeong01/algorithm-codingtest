// 숫자 카드
/**
1. 상근이 가진 카드 정렬하기
2. M개를 대상으로 앞에서부터 상근이가 가진 카드에서 이진탐색후 있으면 1 없으면 0 반환

이진 탐색 : left 처음, mid 중간, right끝 으로 

타겟과 mid 비교해서 mid보다 작다면
R = Mid
L -> R 

타겟이 mid보다 크다면
L = Mid
L <- R

언제까지?
L<R 될 때까지
이동하며 탐색

 */
function solution(count, array, targetCnt, targetArray) {
  array.sort((a, b) => a - b);
  console.log(array);

  const answer = targetArray.map((target) => {
    let left = 0;
    let right = count - 1;
    while (left < right) {
      let mid = Math.floor((left + right) / 2);
      if (array[mid] === target) {
        console.log(target, 1);
        return 1;
      }
      if (array[mid] > target) {
        right = mid;
      } else if (array[mid] < target) {
        left = mid + 1;
      }
    }
    if (left === right && array[left] === target) {
      console.log(target, 1);
      return target, 1;
    }
    console.log(target, 0);
    return 0;
  });

  return answer.join(" ");
}

solution(5, [6, 3, 2, 10, -10], 8, [10, 9, -5, 2, 3, 4, 5, -10]);

// ================= 백준 제출용 ===============================
function solution() {
  const fs = require("fs");
  const filePath =
    process.platform === "linux" ? "/dev/stdin" : __dirname + "/input1.txt";
  const input = fs.readFileSync(filePath).toString().trim().split("\n");
  const count = Number(input[0]);
  const array = input[1]
    .split(" ")
    .map(Number)
    .sort((a, b) => a - b);
  const targetArray = input[3].split(" ").map(Number);

  array.sort((a, b) => a - b);
  // console.log(array);

  const answer = targetArray.map((target) => {
    let left = 0;
    let right = count - 1;
    while (left < right) {
      let mid = Math.floor((left + right) / 2);
      if (array[mid] === target) {
        // console.log(target, 1);
        return 1;
      }
      if (array[mid] > target) {
        right = mid;
      } else if (array[mid] < target) {
        left = mid + 1;
      }
    }
    if (left === right && array[left] === target) {
      // console.log(target, 1);
      return target, 1;
    }
    // console.log(target, 0);
    return 0;
  });

  // return answer.join(" ");
  console.log(answer.join(" "));
}
