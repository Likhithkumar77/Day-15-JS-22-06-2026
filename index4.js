//Create examples for throttling and debouncing


//Debouncing
function debounce(func, delay) {
let timer

return function (...args) {
    clearTimeout(timer)
timer = setTimeout(() => {
    func.apply(this, args)}, delay)
    }
}

function searchData(event) {
    console.log("Searching for:", event.target.value)
}
const debouncedSearch = debounce(searchData, 1000)
document.getElementById("search").addEventListener("input", debouncedSearch)



//Throttling:
function throttle(func, delay) {
let lastCall = 0

return function (...args) {
const now = Date.now();
if (now - lastCall >= delay) {
    lastCall = now;
    func.apply(this, args)}
}}

function handleScroll() {
    console.log("Scroll event:", new Date().toLocaleTimeString())
}
const throttledScroll = throttle(handleScroll, 1000)
window.addEventListener("scroll", throttledScroll)