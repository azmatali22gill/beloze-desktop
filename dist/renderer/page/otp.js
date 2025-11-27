"use strict";
document.addEventListener("DOMContentLoaded", () => {
    const otpInputs = Array.from(document.querySelectorAll(".otp"));
    const verifyBtn = document.getElementById("verifyBtn");
    const errorBox = document.getElementById("errorBox");
    otpInputs.forEach((input, i) => {
        input.addEventListener("input", () => {
            input.value = input.value.replace(/[^0-9]/g, "");
            if (input.value.length === 1 && i < otpInputs.length - 1) {
                otpInputs[i + 1].focus();
            }
            if (input.value.length > 1) {
                const digits = input.value.split("");
                digits.forEach((digit, index) => {
                    if (i + index < otpInputs.length) {
                        otpInputs[i + index].value = digit;
                    }
                });
                const nextIndex = i + digits.length < otpInputs.length ? i + digits.length : otpInputs.length - 1;
                otpInputs[nextIndex].focus();
            }
        });
        // Handle backspace
        input.addEventListener("keydown", (e) => {
            if (e.key === "Backspace" && !input.value && i > 0) {
                otpInputs[i - 1].focus();
            }
        });
        input.addEventListener("focus", () => input.select());
    });
    // --- OTP Verification ---
    verifyBtn.addEventListener("click", async () => {
        errorBox.textContent = "";
        const otp = otpInputs.map(i => i.value.trim()).join("");
        if (otp.length !== otpInputs.length) {
            errorBox.textContent = `Please enter complete ${otpInputs.length}-digit OTP`;
            return;
        }
        try {
            const chainToken = localStorage.getItem("accessToken"); // server requires chainToken
            if (!chainToken) {
                errorBox.textContent = "Session expired. Please login again.";
                setTimeout(() => window.location.href = "index.html", 1500);
                return;
            }
            const BASE_URL = "http://10.1.1.102:4000";
            const payload = {
                otp: parseInt(otp), // server expects number
            };
            const response = await fetch(`${BASE_URL}/api/auth/otp-verification`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json",
                    "chainToken": chainToken,
                },
                body: JSON.stringify(payload),
            });
            const data = await response.json().catch(() => ({ error: "Invalid server response" }));
            if (response.ok) {
                alert("OTP verified successfully!");
                window.location.href = "resetPassword.html";
            }
            else {
                errorBox.textContent = data.message || data.error || `HTTP ${response.status}`;
            }
        }
        catch (err) {
            console.error("API error:", err);
            errorBox.textContent = "Network or server error. Please try again.";
        }
    });
});
//# sourceMappingURL=otp.js.map