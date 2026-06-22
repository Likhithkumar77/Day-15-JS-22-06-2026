//Implement event delegation using dynamic elements.

const itemList = document.getElementById("itemList")
const addBtn = document.getElementById("addBtn")

itemList.addEventListener("click", function(event) {
if (event.target.tagName === "LI") {
    alert("You clicked: " + event.target.textContent)
}})

let count = 3
addBtn.addEventListener("click", function() {
    const newItem = document.createElement("li")
    newItem.textContent = "Item " + count++
    itemList.appendChild(newItem)
})
