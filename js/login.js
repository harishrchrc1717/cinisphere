document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("loginForm");

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const email = document.getElementById("loginEmail").value.trim().toLowerCase();
        const password = document.getElementById("loginPassword").value;

        let users = JSON.parse(localStorage.getItem("users") || "[]");

        const user = users.find(u => u.email === email && u.password === password);

        if (!user) {
            alert("Invalid email or password.");
            return;
        }

        localStorage.setItem("currentUser", JSON.stringify(user));

        alert("Login Successful!");
        window.location.href = "movies.html";
    });
});
