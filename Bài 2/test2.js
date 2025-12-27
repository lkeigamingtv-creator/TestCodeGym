let num1 = prompt("Nhập vào số nguyên dương thứ nhất:");
num1 = parseInt(num1);

let num2 = prompt("Nhập vào số nguyên dương thứ hai:");
num2 = parseInt(num2);

if (num1 > 0 && num2 > 0) {
    let sum1 = 0;
    for (let i = 1; i < num1; i++) {
        if (num1 % i == 0) {
            sum1 = sum1 + i;
        }
    }
    let sum2 = 0;
    for (let j = 1; j < num2; j++) {
        if (num2 % j == 0) {
            sum2 = sum2 + j;
        }
    }
    if (sum1 == num2 && sum2 == num1) {
        console.log("Kết quả: True");
        alert("True. Hai số này là cặp số thân thiết!");
    } else {
        console.log("Kết quả: False");
        alert("False. Hai số này không phải là cặp số thân thiết.");
    }

} else {
    alert("Bạn cần nhập số nguyên lớn hơn 0!");
}