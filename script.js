
let generatebtn = document.querySelector("#generate");
let colours = document.querySelectorAll(".colour");

let colourboxes = document.querySelectorAll(".colourbox");
let codes = document.querySelectorAll(".code");
let copybtn = document.querySelectorAll(".copy");

// Random colour generation

function randomcolor() {
    let random = Math.floor(Math.random() * 16777215);
    return "#" + random.toString(16).padStart(6, "0");
}

// Generate new palette

generatebtn.addEventListener("click", function() {

    colours.forEach(function(colour, index) {

        let newcolor = randomcolor();

        colourboxes[index].style.backgroundColor = newcolor;
        codes[index].innerText = newcolor;

    });

});

// Copy colour code

copybtn.forEach(function(btn, index) {

    btn.addEventListener("click", function() {

        navigator.clipboard.writeText(codes[index].innerText);

    });

});

// Display initial colours

