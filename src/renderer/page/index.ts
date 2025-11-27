interface LoginResponse {
  accessToken?: string;       // For dashboard/API
  verifyAccessCode?: boolean; // Indicates OTP required
  chainToken?: string;        // Token for OTP verification
  user?: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone?: string[];
    [key: string]: any;
  };
  error?: string;
  message?: string;
}

const BASE_URL = "http://10.1.1.102:4000";

document.addEventListener("DOMContentLoaded", () => {
  const emailInput = document.getElementById("email") as HTMLInputElement;
  const passInput = document.getElementById("password") as HTMLInputElement;
  const loginBtn = document.getElementById("loginBtn") as HTMLButtonElement;

  const errorBox = document.createElement("div");
  errorBox.style.color = "red";
  errorBox.style.marginTop = "5px";
  errorBox.style.fontSize = "14px";
  loginBtn.parentElement?.appendChild(errorBox);

  loginBtn.addEventListener("click", async (e: MouseEvent) => {
    e.preventDefault();
    errorBox.textContent = "";

    const email = emailInput.value.trim();
    const password = passInput.value.trim();
    if (!email || !password) {
      errorBox.textContent = "Please enter email and password";
      return;
    }

    try {
      const response = await fetch(`${BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          email,
          password,
          platform: "desktop",
          fcmToken: { deviceId: "electron-desktop", token: "dummy-token" },
        }),
      });

      const text = await response.text();
      let data: LoginResponse = {};
      try {
        data = JSON.parse(text);
      } catch {
        data = { error: "Invalid server response" };
      }
      console.log("LOGIN RAW:", text);

    if (response.ok && data.accessToken) {
    localStorage.setItem("accessToken", data.accessToken);
    localStorage.setItem("chainToken", data.accessToken);

    if (data.verifyAccessCode === true) {
        window.location.href = "otp.html";
    } else {
        window.location.href = "dashboard.html";
    }

    return;
}
      errorBox.textContent = data.message || data.error || `HTTP ${response.status}`;
    } catch (err) {
      console.error("API error:", err);
      errorBox.textContent = "Network or server error. Please try again later.";
    }
  });
});
