document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = Object.fromEntries(new FormData(e.target));

  const res = await fetch("http://localhost:5000/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  const result = await res.json();

  if (res.ok) {
    localStorage.setItem("pascon_token", result.token);
    window.location.href = "pascon1.html";
  } else {
    document.getElementById("status").innerText = result.message;
  }
});
