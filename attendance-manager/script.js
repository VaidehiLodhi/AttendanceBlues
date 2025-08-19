console.log("script loaded 🐊")
console.log("hello world")
const api_url = "http://localhost:3000";

document.getElementById("form").addEventListener("submit", async(e) => {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const res = await fetch(`${api_url}/auth/signup`, {
        method: "POST",
        headers: {"Content-Type" : "application/json"},
        body: JSON.stringify({name, email, password})
    });

    const data = await res.json();
    console.log(data);

    // fetch(`${api_url}/auth/signup`, {
    //     method: "POST",
    //     headers: {"Content-Type" : "application/json"},
    //     body: JSON.stringify({name, email, password})
    // }).then(response => {
    //     return response.json();
    // }).then(data => {
    //     console.log(data);
    // }).catch(err => {
    //     console.log({"error" : err});
    // });

    // fetch(`${api_url}/auth/signup`, {
    //     method: "GET",
    // }).then(response => {
    //     return response.json();
    // }).then(data => {
    //     console.log(data.bub);
    // });

    console.log({name, email, password});
    console.log("form submitted 💖🔥");
})

document.getElementById("logform").addEventListener("submit", async(e) => {
    e.preventDefault();
    const email = document.getElementById("logmail").value
    const password = document.getElementById("logpassword").value

    const res = await fetch(`${api_url}/auth/login`, {
        method: "POST",
        headers: {"Content-Type" : "application/json"},
        body: JSON.stringify({email, password})
    });
    const data = await res.json()

    // fetch(`${api_url}/auth/login`, {
    //     method: "POST",
    //     headers: {"Content-Type" : "application/json"},
    //     body: JSON.stringify({email, password})
    // }).then(response => {
    //     return response.json()
    // }).then(data => {
    //     console.log(data.token)
    // }).catch(err => {
    //     console.log({"error": err})
    // })

    if(data.token) {
        localStorage.setItem("token", data.token);
        alert("Login successful!");
        window.location.href = "dashboard.html";
    } else {
        alert("login failed!");
    }
    
    console.log("form submitted ☁️")
})