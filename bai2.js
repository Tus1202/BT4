function checkPrime() {
    const n = parseInt(document.getElementById("number").value);
    let result = "";

    if (isNaN(n)) {
        result = "Vui lòng nhập một số.";
    } 
    else if (n < 2) {
        result = n + " không phải là số nguyên tố.";
    } 
    else {
        let isPrime = true;

        for (let i = 2; i <= Math.sqrt(n); i++) {
            if (n % i === 0) {
                isPrime = false;
                break;
            }
        }

        if (isPrime) {
            result = n + " là số nguyên tố.";
        } else {
            result = n + " không phải là số nguyên tố.";
        }
    }

    document.getElementById("result").innerHTML = result;
}