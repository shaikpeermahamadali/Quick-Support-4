//checking credentials

// window.addEventListener("DOMContentLoaded", () => {
//   const credentials = JSON.parse(sessionStorage.getItem("credentials") || "{}");

//   if (!credentials.loginID || !credentials.password) {
   
//     window.location.href = "login.html";
//     return
//   }
//   window.location.href = "CodeTantra.html"; 
  
// });


window.addEventListener('DOMContentLoaded', renderSopCards);


// Get and Save SOPs
function getAllSops() {
  return JSON.parse(localStorage.getItem("sopall")) || {};
}
function saveAllSops(data) {
  localStorage.setItem("sopall", JSON.stringify(data));
}

// Render SOP Cards
function renderSopCards() {
  const back_ButtonAtAddSop=document.getElementById("back_ButtonAtAddSop");
  const grid = document.querySelector('.sop-grid');
  const details = document.getElementById('sop-details');
  const addButton = document.getElementById("add_button");
  const back_Button=document.getElementById("back_Button");
  const back_ButtonAtEditSop=document.getElementById("back_ButtonAtEditSop");
  grid.innerHTML = '';
  details.innerHTML = '';
  grid.style.display = 'grid';
  details.style.display = 'none';
  addButton.style.display = "inline-block";
  back_ButtonAtAddSop.style.display="none";
  back_ButtonAtEditSop.style.display="none";

  const allSops = getAllSops();

  Object.entries(allSops).forEach(([key, data]) => {
    const card = document.createElement("div");
    card.className = "sop-card";
    card.innerHTML = `<h3 class="key_sir">${key}</h3>`;
    card.addEventListener("click", () => {
      showSopDetail(key, data);
      back_Button.style.display="none";
    });
    grid.appendChild(card);
  });
}

// Show Detail View
function showSopDetail(key, data) {
  const back_ButtonAtAddSop=document.getElementById("back_ButtonAtAddSop");
  const searchBox=document.querySelector(".search-box");
  const grid = document.querySelector('.sop-grid');
  const details = document.getElementById('sop-details');
  const addButton = document.getElementById("add_button");
  const back_Button=document.getElementById("back_Button");
  const back_ButtonAtEditSop=document.getElementById("back_ButtonAtEditSop");
  back_ButtonAtAddSop.style.display="none";

  grid.style.display = 'none';
  details.style.display = 'block';
  addButton.style.display = "none";
  back_ButtonAtEditSop.style.display="none";
  searchBox.style.display="none";
  

  details.innerHTML = `
    <button class="backButton" id="backButtonAtshowSopDetails">⬅ Back</button>
    <h2>Domain: ${key}</h2>
    <div class="sop-detail-block">
      <div class="edit-button-wrapper">
        <button id="edit" class="edit">Edit</button>
        <button id="deleteAtShowSop" class="edit">Delete</button>
      </div>
      ${Object.entries(data).map(([field, value]) => `
        <div class="sop-detail-item">
          <strong>${field}</strong>
          <p>${value}</p>
        </div>`).join('')}
    </div>
  `;

  document.getElementById("backButtonAtshowSopDetails").addEventListener("click", ()=>{
    
    renderSopCards();
    searchBox.style.display="flex";
    back_Button.style.display="flex";


  });
  document.querySelector("#deleteAtShowSop").addEventListener("click", () => {
    const searchBox=document.querySelector(".search-box");
    const sopall = JSON.parse(localStorage.getItem("sopall")) || {};
    if (sopall[key]) {
      delete sopall[key];
      localStorage.setItem("sopall", JSON.stringify(sopall));
      showErrorToast(`"${key}" deleted successfully`, "green");
      details.style.display = "none";
      grid.style.display = "grid";
      const add_button=document.getElementById("add_button");
      add_button.style.display = "inline-block";
      input_search1.style.display="flex";
      renderSopCards();
      searchBox.style.display="flex";
    back_Button.style.display="flex";
    }
  });
  
  document.getElementById("edit").addEventListener("click", () => editSop(key, data));
}

// Edit SOP with contenteditable
function editSop(key, data) {
  const main = document.querySelector(".main");
  const form = document.createElement("div");
  const renderSopDetails=document.getElementById("sop-details");
  const back_ButtonAtEditSop=document.getElementById("back_ButtonAtEditSop");
  renderSopDetails.style.display="none";
  back_ButtonAtEditSop.style.display="flex";
  form.className = "form";

  let html = `<form>`;
  for (let field in data) {
    html += `
      <div class="sopform">
        <label>${field}:</label>`;
        if(field !== "Domain Name" && field !== "Domain URL"){
        html +=`<button class="delete-button">Delete</button>`;
      } 
        html +=`<div class="editable" id="${field}" contenteditable="true">${data[field]}</div>
      </div>`;
  }
  html += `</form>`;
  form.innerHTML = html;
  main.appendChild(form);

  const buttons = document.createElement("div");
  buttons.className = "add_feild";
  buttons.innerHTML = `
    <button id="cancel_add_sop">Cancel</button>
    <button id="add_feild">Add Field</button>
    <button id="submit_add_sop">Submit</button>`;
  document.body.appendChild(buttons);

  // Field deletion
  document.addEventListener("click", e => {
    if (e.target.classList.contains("delete-button")) {
      e.target.closest(".sopform").remove();
    }
  });

  // Cancel Edit
  document.getElementById("cancel_add_sop").addEventListener("click", () => {
    form.remove();
    buttons.remove();
    showSopDetail(key, data);
  });

  // Add Field
  document.getElementById("add_feild").addEventListener("click", () => {
    document.getElementById("popup").style.display = "flex";
  });

  document.getElementById("okButton").addEventListener("click", () => {
   
    const inputValue = document.getElementById("fieldInput").value.trim();
    document.querySelector(".popup-overlay").style.display = "none";
    if (inputValue !== "") {
      const newField = document.createElement("div");
      newField.className = "sopform";
      newField.innerHTML = `
        <label>${inputValue}:</label>
        <button class="delete-button">Delete</button>
        <div class="editable" id="${inputValue}" contenteditable="true"></div>`;
      form.querySelector("form").appendChild(newField);
      
      document.getElementById("fieldInput").value = "";
    }
  });

  

  // Submit Edit
  document.getElementById("submit_add_sop").addEventListener("click", () => {
    const fields = form.querySelectorAll(".editable");
    const formData = {};
    let newKey = key;

    fields.forEach(field => {
      const id = field.id.trim();
      const value = field.innerHTML.trim();
      if (value) {
        formData[id] = value;
        if (id === "DomainName") newKey = field.textContent.trim();
      }
    });

    const sops = getAllSops();
    delete sops[key];
    sops[newKey] = formData;
    saveAllSops(sops);

    form.remove();
    buttons.remove();
    back_ButtonAtEditSop.style.display="none";
    showErrorToast(`SOP for ${newKey} updated`, "green");
    showSopDetail(newKey, formData);
  });
  back_ButtonAtEditSop.addEventListener("click",()=>{
    showSopDetail(key, data);
    buttons.remove();
    
    back_ButtonAtEditSop.style.display="none";
    form.remove();
  })
  
}

// Add SOP
document.getElementById("add_button").addEventListener("click", () => {
  document.querySelectorAll(".sop-card").forEach(c => c.remove());
  
  showAddSopForm();
});

function showAddSopForm() {
  const searchBox=document.querySelector(".search-box");
  const add_button=document.getElementById("add_button");
  const back_ButtonAtAddSop=document.getElementById("back_ButtonAtAddSop");
  const back_ButtonAtEditSop=document.getElementById("back_ButtonAtEditSop");
  const back_Button=document.getElementById("back_Button");
  back_Button.style.display="none";
  back_ButtonAtEditSop.style.display="none";
  back_ButtonAtAddSop.style.display="flex"
  searchBox.style.display="none";
  add_button.style.display="none";
  const form = document.createElement("div");
  form.className = "form";
  form.innerHTML = `
    <form>
      <div class="sopform">
        <label>Domain Name:</label>
        <div id="Domain Name" contenteditable="true" class="editable"></div>
      </div>
      <div class="sopform">
        <label>Domain URL:</label>
        <div id="Domain URL" contenteditable="true" class="editable"></div>
      </div>
      <div class="sopform" id="Entry Stop Time">
  <label for="Entry Stop Time">Entry Stop Time:</label>
  <button class="delete-button">Delete</button>
  <div id="Entry Stop Time" contenteditable="true" class="editable"></div>
</div>
<br>
<div class="sopform">
  <label for="Non-Technical Queries:">Non-Technical Queries:</label>
  <button class="delete-button">Delete</button>
  <div id="Non-Technical Queries:" contenteditable="true" class="editable"></div>
</div>
<div class="sopform">
  <label for="Login Issues:">Login Issues:</label>
  <button class="delete-button">Delete</button>
  <div id="Login Issues:" contenteditable="true" class="editable"></div>
</div>
<div class="sopform">
  <label for="Slot Booking Issues:">Slot Booking Issues:</label>
  <button class="delete-button">Delete</button>
  <div id="Slot Booking Issues:" contenteditable="true" class="editable"></div>
</div>
<br>
<div class="sopform">
  <label for="Block and Unblock Issues:">Block and Unblock Issues:</label>
  <button class="delete-button">Delete</button>
  <div id="Block and Unblock Issues:" contenteditable="true" class="editable"></div>
</div>
<div class="sopform">
  <label for="Reschedules:">Reschedules:</label>
  <button class="delete-button">Delete</button>
  <div id="Reschedules:" contenteditable="true" class="editable"></div>
</div>
<div class="sopform">
  <label for="Extensions:">Extensions:</label>
  <button class="delete-button">Delete</button>
  <div id="Extensions:" contenteditable="true" class="editable"></div>
</div>
<br>
<div class="sopform">
  <label for="Mock Test Instructions:">Mock Test Instructions:</label>
  <button class="delete-button">Delete</button>
  <div id="Mock Test Instructions:" contenteditable="true" class="editable"></div>
</div>
<div class="sopform">
  <label for="Mock Test Rescheduling:">Mock Test Rescheduling:</label>
  <button class="delete-button">Delete</button>
  <div id="Mock Test Rescheduling:" contenteditable="true" class="editable"></div>
</div>
<div class="sopform">
  <label for="Exam Not Scheduled:">Exam Not Scheduled:</label>
  <button class="delete-button">Delete</button>
  <div id="Exam Not Scheduled:" contenteditable="true" class="editable"></div>
</div>
<br>
<div class="sopform">
  <label for="Issue with the Question Paper:">Issue with the Question Paper:</label>
  <button class="delete-button">Delete</button>
  <div id="Issue with the Question Paper:" contenteditable="true" class="editable"></div>
</div>
<div class="sopform">
  <label for="OTP Expired:">OTP Expired:</label>
  <button class="delete-button">Delete</button>
  <div id="OTP Expired:" contenteditable="true" class="editable"></div>
</div>
<div class="sopform">
  <label for="Additional Info:">Additional Info:</label>
  <button class="delete-button">Delete</button>
  <div id="Additional Info:" contenteditable="true" class="editable"></div>
</div>
    </form>`;
  document.querySelector(".main").appendChild(form);

  const buttons = document.createElement("div");
  buttons.className = "add_feild";
  buttons.innerHTML = `
    <button id="cancel_add_sop">Cancel</button>
    <button id="add_feild">Add Field</button>
    <button id="submit_add_sop">Submit</button>`;
  document.body.appendChild(buttons);

  document.getElementById("cancel_add_sop").addEventListener("click", () => {
    form.remove();
    buttons.remove();
    document.getElementById("add_button").disabled = false;
    back_Button.style.display="flex";
    searchBox.style.display="flex";
    renderSopCards();
  });

  document.getElementById("add_feild").addEventListener("click", () => {
    document.getElementById("popup").style.display = "flex";
  });

  document.getElementById("okButton").addEventListener("click", () => {
    const field = document.getElementById("fieldInput").value.trim();
    if (field) {
      const newField = document.createElement("div");
      newField.className = "sopform";
      newField.innerHTML = `
        <label>${field}:</label>
        <button class="delete-button">Delete</button>
        <div id="${field}" contenteditable="true" class="editable"></div>`;
      form.querySelector("form").appendChild(newField);
      document.getElementById("popup").style.display = "none";
      document.getElementById("fieldInput").value = "";
    }
  });

  document.getElementById("submit_add_sop").addEventListener("click", () => {
    const fields = form.querySelectorAll(".editable");
    const formData = {};
    let domainName = "";

    fields.forEach(div => {
      const id = div.id.trim();
      const value = div.innerHTML.trim();
      if (value) {
        formData[id] = value;
        if (id === "Domain Name") domainName = div.textContent.trim();
      }
    });

    const sops = getAllSops();

    if (!domainName) {
      showErrorToast("Domain Name is required", "red");
      return;
    }

    if (sops[domainName]) {
      showErrorToast("Domain already exists", "red");
      return;
    }

    sops[domainName] = formData;
    saveAllSops(sops);
    showErrorToast(`SOP for ${domainName} saved`, "green");
    form.remove();
    buttons.remove();
    document.getElementById("add_button").disabled = false;
    
    renderSopCards();
    back_Button.style.display="flex";
    searchBox.style.display="flex";

  });
  document.addEventListener("click", e => {
    if (e.target.classList.contains("delete-button")) {
      e.target.closest(".sopform").remove();
    }
  });

  back_ButtonAtAddSop.addEventListener("click",function(){
    form.remove();
    buttons.remove();
    renderSopCards();
    searchBox.style.display="flex";
    back_ButtonAtAddSop.style.display="flex";
    
  });
}

// Toast
function showErrorToast(message, color) {
  const toast = document.createElement("div");
  toast.className = "toast-notification";
  toast.textContent = message;
  toast.style.backgroundColor = color;
  document.body.appendChild(toast);
  setTimeout(() => {
    toast.classList.add("toast-exit");
    setTimeout(() => toast.remove(), 500);
  }, 2000);
}

// Search
document.getElementById("input_search").addEventListener("input", function () {
  const search = this.value.toLowerCase();
  document.querySelectorAll(".sop-card").forEach(card => {
    const key = card.querySelector(".key_sir").textContent.toLowerCase();
    card.style.display = key.includes(search) ? "block" : "none";
  });
});

const backatshowcards=document.getElementById("back_Button");
backatshowcards.addEventListener("click", function(){

  window.location.href="CodeTantra.html";
})