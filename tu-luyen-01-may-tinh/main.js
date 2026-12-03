const number1Input = document.getElementById("number1");
const number2Input = document.getElementById("number2");
const operatorInput = document.getElementById("pheptinh")
const calculateButton = document.getElementById("btn-calculate");
const resultElement = document.getElementById("result");

calculateButton.addEventListener("click", function () {
    const number1 = number1Input.value;
    const number2 = number2Input.value;
    const operator = operatorInput.value;
    let message;

    if (number1 === "" || number2 === "") {
        message = "Vui lòng nhập đủ 2 số!";
        resultElement.textContent = message;
        return;
    }

    switch (operator) {
        case "+":
            message = "Tổng là " + (Number(number1) + Number(number2));
            break;
        case "-":
            message = "Hiệu là " + (Number(number1) - Number(number2));
            break;
        case "*":
            message = "Tích là " + (Number(number1) * Number(number2));
            break;
        case "/":
            if (number2 == 0)
                message = "Không thể chia cho 0";
            else
                message = "Chia là " + (Number(number1) / Number(number2));
            break;
        case "%":
            if (number2 == 0)
                message = "Không thể chia cho 0";
            else
                message = "Chia lấy dư là " + (Number(number1) % Number(number2));
            break;
        default:
            message = "Phép tính không hợp lệ!"
            break;
    }
    resultElement.textContent = message;
})