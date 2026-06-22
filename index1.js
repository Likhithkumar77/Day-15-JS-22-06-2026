//Compare the execution flow of bubbling and capturing.


const grandparent = document.getElementById("grandparent")
const parent = document.getElementById("parent")
const child = document.getElementById("child")

grandparent.addEventListener("click", () => {
    console.log("Grandparent - Capturing")
},true)

parent.addEventListener("click", () => {
    console.log("parent - Capturing")
},true)

grandparent.addEventListener("click", () => {
    console.log("Grandparent - Bubbling")
})

parent.addEventListener("click", () => {
    console.log("parent - Bubbling")
})

child.addEventListener("click", () => {
    console.log("Button Clicked");
})
