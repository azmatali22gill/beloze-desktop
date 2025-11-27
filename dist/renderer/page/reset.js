"use strict";
document.addEventListener("DOMContentLoaded", () => {
    const newPasswordInput = document.getElementById("newPassword");
    const confirmPasswordInput = document.getElementById("confirmPassword");
    const resetBtn = document.getElementById("resetBtn");
    const errorBox = document.getElementById("errorBox");
    resetBtn.addEventListener("click", async () => {
        errorBox.textContent = "";
        const newPassword = newPasswordInput.value.trim();
        const confirmPassword = confirmPasswordInput.value.trim();
        if (!newPassword || !confirmPassword) {
            errorBox.textContent = "Please fill in both fields";
            return;
        }
        if (newPassword !== confirmPassword) {
            errorBox.textContent = "Passwords do not match";
            return;
        }
        try {
            const accessToken = localStorage.getItem("accessToken");
            if (!accessToken) {
                window.location.href = "index.html";
                return;
            }
            const BASE_URL = "http://10.1.1.102:4000";
            const response = await fetch(`${BASE_URL}/api/auth/reset-password`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                    Authorization: `Bearer ${accessToken}`
                },
                body: JSON.stringify({
                    newPassword
                })
            });
            const text = await response.text();
            let data = {};
            try {
                data = JSON.parse(text);
            }
            catch {
                data = { error: "Invalid server response" };
            }
            if (response.ok) {
                alert("Password reset successfully! Please login with your new password.");
                localStorage.removeItem("accessToken");
                window.location.href = "index.html";
                return;
            }
            errorBox.textContent = data.message || data.error || `HTTP ${response.status}`;
        }
        catch (err) {
            console.error("API error:", err);
            errorBox.textContent = "Network or server error. Please try again.";
        }
    });
});
//# sourceMappingURL=reset.js.map