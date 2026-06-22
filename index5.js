//Implement callback functions with practical scenarios


//
function greet(name, callback) {
    console.log("Hello, " + name)
    callback()
}
function sayBye() {
    console.log("Goodbye!")
}
greet("John", sayBye)


//
function calculateMarks(marks, callback) {
    let total = marks.reduce((sum, mark) => sum + mark, 0)
    callback(total)
}
function displayResult(total) {
    console.log("Total Marks:", total)
}
calculateMarks([85, 90, 78, 88], displayResult)


//
const salaries = [25000, 30000, 45000]
const updatedSalaries = salaries.map(function(salary) {
    return salary + 5000
})
console.log(updatedSalaries)