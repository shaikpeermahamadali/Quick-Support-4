// window.addEventListener("DOMContentLoaded", () => {
//   const credentials = JSON.parse(sessionStorage.getItem("credentials") || "{}");

//   if (!credentials.loginID || !credentials.password) {
   
//     window.location.href = "login.html";
//     return
//   }
//   window.location.href = "CodeTantra.html"; 
  
// });

const loginForm = document.getElementById("loginForm");
const resetSection = document.getElementById("resetSection");
const resetBtn = document.getElementById("resetBtn");

let currentUserID = null;

loginForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const userid = document.getElementById("userid").value.trim();
  const password = document.getElementById("password").value;
  const credentials = {
    loginID: userid,
    password: password,
  };
  
  sessionStorage.setItem("credentials", JSON.stringify(credentials));
  const usersData = JSON.parse(localStorage.getItem("usersData") || "{}");

  if (usersData[userid]) {
    const user = usersData[userid];

    // If user has already set a new password
    if (user.new_password) {
      if (user.new_password === password) {
        showErrorToast(`Successfully logged in with the id ${userid}`,"green")
        window.location.href = "CodeTantra.html"; 
      } else {
        showErrorToast(`Incorrect password`,"red")
      }
    } else {
      // If no new password yet, check default password
      if (user.Password === password) {
        currentUserID = userid;
        showErrorToast("First time login. Please set your new password.","Green");
        loginForm.style.display = "none";
        resetSection.style.display = "block";
      } else {
        showErrorToast(`Incorrect password`,"red")
      }
    }

  } else {
    showErrorToast(`Team member ${userid}not found`,"red")
  }
});

resetBtn.addEventListener("click", function () {
  const newPassword = document.getElementById("newPassword").value;

  if (!newPassword) {
    showErrorToast(`Please enter a new password`,"green")
    return;
  }

  const usersData = JSON.parse(localStorage.getItem("usersData") || "{}");

  if (usersData[currentUserID]) {
    usersData[currentUserID].new_password = newPassword;
    localStorage.setItem("usersData", JSON.stringify(usersData));
    showErrorToast(`Password updated successfully`,"Green")
    window.location.href = "CodeTantra.html"; // next page going
  } else {
    showErrorToast(`Team member not found`,"red")
  }
});
function showErrorToast(message, color) {
  const toast = document.createElement("div");
  toast.className = "toast-notification";
  toast.textContent = message;
  toast.style.backgroundColor = color;
  document.body.appendChild(toast);
  setTimeout(() => {
    toast.classList.add("toast-exit");
    setTimeout(() => toast.remove(), 500);
  }, 2500);
}
