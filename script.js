const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.innerText;

        switch(value){
case "log":
    if (display.value === "" || Number(display.value) <= 0) {
        display.value = "Error";
    } else {
        display.value = Math.log10(Number(display.value)).toFixed(8);
    }
    break;
case "ln":
    if (display.value === "" || Number(display.value) <= 0) {
        display.value = "Error";
    } else {
        display.value = Math.log(Number(display.value)).toFixed(8);
    }
    break;
case "sin":
    display.value = Math.sin(Number(display.value) * Math.PI / 180).toFixed(8);
    break;
    case "cos":
    display.value = Math.cos(Number(display.value) * Math.PI / 180).toFixed(8);
    break;
    case "tan":
    display.value = Math.tan(Number(display.value) * Math.PI / 180).toFixed(8);
    break;
            case "AC":
                display.value = "";
                break;
case "⌫":
    display.value = display.value.slice(0, -1);
    break;
            case "=":
                try{
                    let expression = display.value
                        .replace(/×/g,"*")
                        .replace(/÷/g,"/");

                    display.value = math.evaluate(expression);
                }
                catch{
                    display.value = "Error";
                }
                break;

           case "π":
    display.value = Math.PI.toFixed(8);
    break;
case "e":
    display.value = Math.E.toFixed(8);
    break;
case "√":
    if (Number(display.value) < 0) {
        display.value = "Error";
    } else {
        display.value = Math.sqrt(Number(display.value)).toFixed(8);
    }
    break;

           case "x²":
    display.value = Math.pow(Number(display.value), 2).toFixed(8);
    break;
case "xʸ":
    display.value += "^";
    break;
            default:
                display.value += value;
        }
    });
});