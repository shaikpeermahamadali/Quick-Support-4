//checking credentials

// window.addEventListener("DOMContentLoaded", () => {
//   const credentials = JSON.parse(sessionStorage.getItem("credentials") || "{}");

//   if (!credentials.loginID || !credentials.password) {
   
//     window.location.href = "login.html";
//     return
//   }
//   window.location.href = "CodeTantra.html"; 
  
// });


const sop_submit = document.getElementById("submit_add_sop");
sop_submit.addEventListener("click", function () {
  const domainName_check = document.getElementById("DomainName").value.trim(); // optional: .trim() to remove spaces

  const keysArray = Object.keys(localStorage); // Get all keys from localStorage

  if (!keysArray.includes(domainName_check)) {
    // code for storing the entered data into localstorage on clicking submit button
    const value_field = document.querySelectorAll("textarea");
    const formData = {};
    let keyName = "";

    value_field.forEach(textarea => {
      let value_field_id = textarea.id.trim();
      if (textarea.value.trim() !== "") {
        formData[value_field_id] = textarea.value.trim();

        if (value_field_id === "DomainName") {
          keyName = textarea.value.trim();
        }
      }
    });

    localStorage.setItem(keyName, JSON.stringify(formData));

    const form3 = document.querySelectorAll(".form");
    form3.forEach(sop => {
      sop.remove();
    });

    add_feild.remove();
    add_button.disabled = false;

    const removecards = document.querySelectorAll(".card");
    removecards.forEach(card => {
      card.remove();
    });

    sop_submit.disabled = true;
    showErrorToast(`SOP for the domain ${keyName}  saved successfully`, "green");
    renderSopCards();
  } else {
    showErrorToast("Domain name already exists!", "red");
  }
});
