const form = document.querySelector("#login form");


form.addEventListener("submit", async function (event) {
    event.preventDefault();
    const response = await fetch("http://localhost:5678/api/users/login", {
        method: "POST",
        headers: { "Content-Type" : "application/json" },
        body: JSON.stringify({ email: form.email.value, password: form.password.value })
    });

    if (response.ok) {
        const data = await response.json();
        localStorage.setItem("token", data.token);
        window.location.href = "./index.html";
    } else {
        alert("E-mail ou mot de passe incorrect");
    }
})