let input = document.querySelector("input");
let ul = document.querySelector("ul");

input.onkeydown = function(event) {
    if (event.key == "Enter") {
        let li = document.createElement("li");
        let span = document.createElement("span");
        span.innerHTML = input.value;
        let img = document.createElement("img");
        img.setAttribute("src", "garbage.svg");
        li.appendChild(img);
        li.appendChild(span);
        ul.appendChild(li);
        input.value = "";
    }
}
ul.onclick = function(event) {
    if (event.target.tagName == "LI" || event.target.tagName == "SPAN") {
        event.target.classList.toggle("checked");
    }
    if (event.target.tagName == "IMG") {
        event.target.parentElement.remove();
    }
}
document.querySelector(".finish").onclick = function() {
    let elements = ul.querySelectorAll("li");
    for (let i = 0; i < elements.length; i++) {
        elements[i].classList.add("checked");
    }
}
document.querySelector(".clear").onclick = function() {
    ul.innerHTML = "";
}