function printNumbers() {
    const n = parseInt(document.getElementById("number").value);

    if (isNaN(n) || n < 1) {
        document.getElementById("result").innerHTML =
            "Vui lòng nhập một số nguyên dương!";
        return;
    }

    let output = "";

    for (let i = 1; i <= n; i++) {
        output += i + " ";
    }

    document.getElementById("result").innerHTML = output;
}