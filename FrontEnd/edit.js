const token = localStorage.getItem("token");
const connected = token !== null;

if (connected) {
    const editor = document.querySelectorAll(".editor");
    const visitor = document.querySelectorAll(".visitor");

    for (let i = 0; i < editor.length; i++) {
        editor[i].classList.toggle("mask", false);
    }
    for (let i = 0; i < visitor.length; i++) {
        visitor[i].classList.toggle("mask", true);
    }
    document.body.classList.add("loggedIn");
}

const buttonLogOut = document.querySelector("#logOut");
buttonLogOut.addEventListener("click", function () {
    localStorage.removeItem("token");
})