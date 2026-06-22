// Create examples demonstrating event bubbling and event capturing.


//Event Bubbling
const outer = document.getElementById("outer")
const inner = document.getElementById("inner")
const btn = document.getElementById("btn")
outer.addEventListener("click", () => {
  console.log("Outer Div")
})
inner.addEventListener("click", () => {
  console.log("Inner Div")
})
btn.addEventListener("click", () => {
  console.log("Button")
})


//Event Capturing
const outter = document.getElementById("outerr")
const innerr = document.getElementById("innerr")
const btnn = document.getElementById("btnn")

outer.addEventListener("click",() => {
    console.log("Outer Div")},true)
inner.addEventListener("click",() => {
    console.log("Inner Div")},true)
btn.addEventListener("click",() => {
    console.log("Button")},true)
