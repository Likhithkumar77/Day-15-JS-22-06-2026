// Compare callback-based and Promise-based implementations

//Callback-Based
function getUser(callback) {
    setTimeout(() => {
        const user = {
            id: 1,
            name: "John"
        }
        callback(null, user)
    }, 2000)
}

getUser((error, user) => {
    if (error) {
        console.log("Error:", error)
    } else {
        console.log("User:", user)
    }
})


//Promise-Based
function getUser() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const user = {
                id: 1,
                name: "John"
            }
            resolve(user)
        }, 2000)
    })
}


getUser()
.then((user) => {
    console.log("User:", user)
})
.catch((error) => {
    console.log("Error:", error)
})