// Practice common browser events such as click, input, submit, and change.

document.getElementById("clickBtn").addEventListener("click", () => {
    document.getElementById("clickResult").textContent = "Button was clicked!"
})

document.getElementById("nameInput").addEventListener("input", (event) => {
    document.getElementById("inputResult").textContent = "Typing: " + event.target.value
})

document.getElementById("city").addEventListener("change", (event) => {
    document.getElementById("changeResult").textContent = "Selected City: " + event.target.value
})

document.getElementById("myForm").addEventListener("submit", (event) => {
    event.preventDefault()
    document.getElementById("submitResult").textContent = "Form submitted successfully!"
})


