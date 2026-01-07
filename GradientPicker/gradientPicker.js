let btn1 = document.getElementById("myButton1");
    let btn2 = document.getElementById("myButton2");
    let copyDiv = document.querySelector(".copyCode");
    let rgb1 = "#051937";
    let rgb2 = "#008793";

    const hexaValues = () => {
        let colors = "#";
        let myHexaValues = "0123456789ABCDEF";
        for (let i = 0; i < 6; i++) {
            colors += myHexaValues[Math.floor(Math.random() * myHexaValues.length)];
        }
        return colors; // IMPORTANT
    };

    const updateGradient = () => {
        document.body.style.backgroundImage = `linear-gradient(to right, ${rgb1}, ${rgb2})`;
        copyDiv.innerHTML = `background-image: linear-gradient(to right, ${rgb1}, ${rgb2});`;
    };

    const handleButton1 = () => {
        rgb1 = hexaValues();
        btn1.innerHTML = rgb1;
        updateGradient();
    };

    const handleButton2 = () => {
        rgb2 = hexaValues();
        btn2.innerHTML = rgb2;
        updateGradient();
    };

    btn1.addEventListener("click", handleButton1);
    btn2.addEventListener("click", handleButton2);

    copyDiv.addEventListener("click", () => {
        navigator.clipboard.writeText(copyDiv.innerHTML);
        alert("Code Copied to Clipboard");
    });

    updateGradient(); // initial gradient