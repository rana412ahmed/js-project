let darkbtn = document.getElementById("darkMode")
let lightMode = document.getElementById("lightMode")
let blueMode = document.getElementById("blueMode")


let body = document.body

darkbtn.addEventListener("click", function(){
    body.classList.remove("blue", "light")
    body.classList.add("dark")
})

lightMode.addEventListener("click", function(){
    body.classList.remove("dark", "blue")
    body.classList.add("light")
})

blueMode.addEventListener("click", function(){
    body.classList.remove("dark", "light")
    body.classList.add("blue")
})