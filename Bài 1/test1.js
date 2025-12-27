let n;
do {
    n = prompt("Nhập số lượng phần tử n (0 < n <= 50):");
    n = Number(n);
} while (!Number.isInteger(n) || n <= 0 || n > 50);

let arr = [];
for (let i = 0; i < n; i++) {
    let element = parseInt(prompt(`Nhập phần tử thứ ${i + 1}:`));
    arr.push(element);
}
console.log("Mảng vừa nhập là:", arr);
document.write("Mảng vừa nhập là: [" + arr.join(", ") + "]<br>");

let sum = 0;
let count = 0;
let oddnumbers = [];

for (let i = 0; i < arr.length; i++) {
    if (i % 2 === 0 && arr[i] % 2 !== 0) {
        sum += arr[i];
        count++;
        oddnumbers.push(arr[i]);
    }
}

// hiển thị result
if (count > 0) {
    let average = sum / count;
    let resultString = `Các số lẻ ở vị trí chẵn là: ${oddnumbers.join(", ")} => TBC = (${oddnumbers.join(" + ")}) / ${count} = ${average}`;
    console.log(resultString);
    document.write(resultString);
} else {
    console.log("Không có số lẻ nào ở vị trí chẵn.");
    document.write("Không có số lẻ nào ở vị trí chẵn.");
}