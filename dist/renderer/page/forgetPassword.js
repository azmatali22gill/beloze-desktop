"use strict";
document.addEventListener("DOMContentLoaded", () => {
    const forgetEmailInput = document.getElementById("forgetEmail");
    const forgetBtn = document.getElementById("forgetBtn");
    forgetBtn.addEventListener("click", async (e) => {
        e.preventDefault();
        const BASE_URL = "http://10.1.1.102:4000";
        const email = forgetEmailInput.value.trim();
        if (!email) {
            alert("Enter your email");
            return;
        }
        try {
            const res = await fetch(`${BASE_URL}/api/auth/request-forget-password`, {
                method: "POST",
                headers: { "Content-Type": "application/json", "Accept": "application/json" },
                body: JSON.stringify({
                    "platform": "desktop",
                    email,
                })
            });
            const text = await res.text();
            let data = {};
            try {
                data = JSON.parse(text);
            }
            catch {
                data = { error: "Invalid response" };
            }
            if (res.ok) {
                alert(data.message || "Password reset link sent");
                window.location.href = "../src/otp.html";
                return;
            }
            if (res.status === 422)
                alert(data.message || "Email not registered");
            else
                alert(data.error || `Request failed (HTTP ${res.status})`);
        }
        catch (err) {
            console.error(err);
            alert("Network error");
        }
    });
});
//# sourceMappingURL=forgetPassword.js.map