//checking credentials

// window.addEventListener("DOMContentLoaded", () => {
//   const credentials = JSON.parse(sessionStorage.getItem("credentials") || "{}");

//   if (!credentials.loginID || !credentials.password) {
   
//     window.location.href = "login.html";
//     return
//   }
//   window.location.href = "CodeTantra.html"; 
  
// });


document.addEventListener("DOMContentLoaded", function () {
  fur(); // Call after DOM is ready
});

function fur() {
  const form = document.getElementById("activityForm"); // define form
  const textareas = form.querySelectorAll("textarea");

  textareas.forEach(textarea => {
    textarea.style.height = "auto";
    textarea.style.height = textarea.scrollHeight + "px";

    textarea.addEventListener("input", function () {
      this.style.height = "auto";
      this.style.height = this.scrollHeight + "px";
    });
  });
}

async function submitActivity(event) {
  event.preventDefault();

  const data = {
    date: document.getElementById('activityDate').value,
    whatsappQueries: document.getElementById('whatsappQueries').value.trim(),
    whatsappAssisted: document.getElementById('whatsappAssisted').value.trim(),
    emailQueries: document.getElementById('emailQueries').value.trim(),
    emailCount: document.getElementById('emailCount').value.trim(),
    exotelCalls: document.getElementById('exotelCalls').value.trim(),
    otherWorks: document.getElementById('otherWorks').value.trim(),
    newLearning: document.getElementById('newLearning').value.trim()
  };

}
// Resize textarea on input

