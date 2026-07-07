function submitData() {
    const a = parseFloat(document.getElementById("a").value);
    const b = parseFloat(document.getElementById("b").value);
    const c = parseFloat(document.getElementById("c").value);

    let result = "";

    // Kiểm tra nhập thiếu
    if (isNaN(a) || isNaN(b) || isNaN(c)) {
        result = "Vui lòng nhập đầy đủ a, b, c.";
    }
    // Phương trình bậc nhất
    else if (a === 0) {
        if (b === 0) {
            if (c === 0) {
                result = "Phương trình có vô số nghiệm.";
            } else {
                result = "Phương trình vô nghiệm.";
            }
        } else {
            let x = -c / b;
            result = "Phương trình bậc nhất có nghiệm x = " + x;
        }
    }
    // Phương trình bậc hai
    else {
        let delta = b * b - 4 * a * c;

        if (delta < 0) {
            result = "Phương trình vô nghiệm.";
        }
        else if (delta === 0) {
            let x = -b / (2 * a);
            result = "Phương trình có nghiệm kép x = " + x;
        }
        else {
            let x1 = (-b + Math.sqrt(delta)) / (2 * a);
            let x2 = (-b - Math.sqrt(delta)) / (2 * a);

            result = "Phương trình có 2 nghiệm:<br>";
            result += "x₁ = " + x1 + "<br>";
            result += "x₂ = " + x2;
        }
    }

    document.getElementById("result").innerHTML = result;
}