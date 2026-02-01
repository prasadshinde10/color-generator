let btn = document.querySelector("#gen-btn");

btn.addEventListener("click", function() {
    let h3 = document.querySelector("h3");
    let colorSpan = document.querySelector("#color-text");
    let randomColor = getRandomColor();
    
    // Update text
    colorSpan.innerText = randomColor;
    
    // Change background of the WHOLE body
    document.body.style.backgroundColor = randomColor;
    
    console.log("Color updated to:", randomColor);
});

function getRandomColor() {
    let red = Math.floor(Math.random() * 256);
    let green = Math.floor(Math.random() * 256);
    let blue = Math.floor(Math.random() * 256);
    return `rgb(${red}, ${green}, ${blue})`;
}