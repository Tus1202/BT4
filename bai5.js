function sumOdd() {
    const input = document.getElementById("array").value;
    if (input.trim() === "") {
        document.getElementById("result").innerHTML =
            "Vui lòng nhập dãy số!";
        return;
    }
    // Chuyển chuỗi thành mảng số
    const arr = input
        .trim()
        .split(/\s+/)
        .map(Number)
        .filter((num) => !isNaN(num));
    if (arr.length === 0) {
        document.getElementById("result").innerHTML =
            "Vui lòng nhập ít nhất một số hợp lệ!";
        return;
    }
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 !== 0) {
            sum += arr[i];
        }
    }
    document.getElementById("result").innerHTML =
        "Tổng các số lẻ là: " + sum;
    console.log(arr);
    console.log(sum);
}