// Login og API-kald bruger samme session og CSRF-token.
(function () {
    "use strict";
    const state = window.PLAN_SESSION;
    const api = async (payload) => {
        const response = await fetch("api.php", {
            method: "POST",
            credentials: "same-origin",
            headers: { "Content-Type": "application/json", "X-CSRF-Token": state.csrf },
            body: JSON.stringify(payload)
        });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || "Handlingen kunne ikke gennemføres.");
        return result;
    };
    window.PLAN_API = api;

    const login = document.getElementById("login-form");
    if (login) login.addEventListener("submit", async (event) => {
        event.preventDefault();
        const message = document.getElementById("login-besked");
        message.textContent = "Logger ind…";
        try {
            await api({ action: "login", password: login.elements.password.value });
            location.reload();
        } catch (error) { message.textContent = error.message; }
    });

    const logout = document.getElementById("log-ud");
    if (logout) logout.addEventListener("click", async () => {
        try { await api({ action: "logout" }); location.reload(); }
        catch (error) { document.getElementById("admin-besked").textContent = error.message; }
    });
})();
