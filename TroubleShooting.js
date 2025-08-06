//checking credentials

// window.addEventListener("DOMContentLoaded", () => {
//   const credentials = JSON.parse(sessionStorage.getItem("credentials") || "{}");

//   if (!credentials.loginID || !credentials.password) {
   
//     window.location.href = "login.html";
//     return
//   }
//   window.location.href = "CodeTantra.html"; 
  
// });


// ✅ Initialize SOP cards on DOM load
window.addEventListener('DOMContentLoaded', renderSopCards);

function renderSopCards() {
  const backatshowcards=document.getElementById("back_Button");
  const grid = document.querySelector('.sop-grid');
  const details = document.getElementById('sop-details');
  const add_button = document.getElementById("add_button");
 
  


  grid.innerHTML = '';
  details.innerHTML = '';
  details.style.display = 'none';
  grid.style.display = 'grid';
  backatshowcards.style.display="flex";


  const allSops = JSON.parse(localStorage.getItem("allSOPs")) || {};

  Object.keys(allSops).forEach(key => {
    const card = document.createElement("div");
    card.className = "sop-card";

    const title = document.createElement("h3");
    title.className = "key_sir";
    title.textContent = key;
    card.appendChild(title);

    card.addEventListener("click", () => {
      showSopDetail(key, allSops[key]);
    });

    grid.appendChild(card);
  });
}

function showSopDetail(key, data) {
  const backatshowcards=document.getElementById("back_Button");
  const details = document.getElementById("sop-details");
  const grid = document.querySelector(".sop-grid");
  const add_button = document.getElementById("add_button");
  const input_search1=document.querySelector(".search-box");
  input_search1.style.display="none";

  backatshowcards.style.display="none";
  details.style.display = "block";
  grid.style.display = "none";
  add_button.style.display = "none";

  details.innerHTML = `
    <button id="backButton" class="backButtons">⬅ Back</button>
    <h2>Query: <span>${key}</span></h2>
    <div class="sop-detail-block">
      <div class="edit-button-wrapper">
        <button class="edit">Edit</button>
        <button class="deleteAtIssue">Delete</button>
        <button class="copy">Copy</button>
      </div>
      <div class="sop-detail-item">
        <strong>Resolution:</strong>
        <p id="Resolution_value">${data["resolution_on_issue"].replace(/\n/g, "<br>")}</p>
      </div>
    </div>
  `;

  document.getElementById("backButton").addEventListener("click", () => {
    details.style.display = "none";
    grid.style.display = "grid";
    add_button.style.display = "inline-block";
    input_search1.style.display="flex";
    renderSopCards();
  });
  
  document.querySelector(".edit").addEventListener("click", () => editSop(key, data));
  

  document.querySelector(".deleteAtIssue").addEventListener("click", () => {
    const allSops = JSON.parse(localStorage.getItem("allSOPs")) || {};
    if (allSops[key]) {
      delete allSops[key];
      localStorage.setItem("allSOPs", JSON.stringify(allSops));
      showErrorToast(`"${key}" deleted successfully`, "green");
      details.style.display = "none";
      grid.style.display = "grid";
      add_button.style.display = "inline-block";
      input_search1.style.display="flex";
      renderSopCards();
    }
  });

  document.querySelector(".copy").addEventListener("click", () => {
    const text = document.getElementById("Resolution_value").innerText.trim();
    navigator.clipboard.writeText(text).then(() => showErrorToast("Copied!", "green"))
      .catch(() => showErrorToast("Failed to copy!", "red"));
  });
}

function editSop(key, data) {
  alert("munna")
  const main = document.querySelector(".main");
  const details = document.getElementById("sop-details");
  details.style.display = "none";

  const form = document.createElement("div");
  form.classList.add("form");
  form.innerHTML = `
    <form>
      <div class="editor-container">
        <label><strong>Query:</strong></label>
        <div id="Issue_or_Query" contenteditable="true" class="rich-editor">${(data.Issue_or_Query || '').replace(/\n/g, "<br>")}</div>
      </div>
      <div class="editor-container">
        <label><strong>Resolution:</strong></label>
        <div id="Issue_or_Query" contenteditable="true" class="rich-editor">${(data.resolution_on_issue || '').replace(/\n/g, "<br>")}</div>
        
      </div>
    </form>`;

  main.appendChild(form);

  const actionDiv = document.createElement("div");
  actionDiv.className = "add_feild";
  actionDiv.innerHTML = `
    <button id="back_to_sop">⬅ Back</button>
    <button id="submit_add_sop">Submit</button>
  `;
  document.body.appendChild(actionDiv);

  document.getElementById("back_to_sop").addEventListener("click", () => {
    form.remove();
    actionDiv.remove();
    showSopDetail(key, data);
  });

  submitting_to_localstorage(key);
}
//add function message
function addfunction() {
  const main = document.querySelector(".main");
  const add_button = document.getElementById("add_button");
  const backatshowcards=document.getElementById("back_Button");
  const input_search=document.querySelector(".search-box");

  input_search.style.display="none";
  
  add_button.disabled = true;
  add_button.style.display="none";
  backatshowcards.style.display="none";

  const form = document.createElement("div");
  form.className = "form";
  form.innerHTML = `
    <form>
      <div class="editor-container">
        <label>Query:</label>
        <div id="Issue_or_Query" contenteditable="true" class="rich-editor"></div>
      </div>
      <div class="editor-container">
        <label>Resolution:</label>
        <div id="resolution_on_issue" contenteditable="true" class="rich-editor"></div>
      </div>
    </form>
  `;
  main.appendChild(form);

  const actionDiv = document.createElement("div");
  actionDiv.className = "add_feild";
  actionDiv.innerHTML = `
    <button id="cancel_add_sop">Cancel</button>
    <button id="submit_add_sop">Submit</button>
  `;
  document.body.appendChild(actionDiv);

  document.getElementById("cancel_add_sop").addEventListener("click", () => {
    form.remove();
    actionDiv.remove();
    add_button.disabled = false;
    add_button.style.display="flex";
    input_search.style.display="flex";
    renderSopCards();
  });

  submitting_to_localstorage();
  
}

document.getElementById("add_button").addEventListener("click", () => {
  document.querySelectorAll(".sop-card").forEach(card => card.remove());
  addfunction();
});
//local storage submission code
function submitting_to_localstorage(originalKey = null) {
  document.getElementById("submit_add_sop").addEventListener("click", () => {
    const issue = document.getElementById("Issue_or_Query").innerText.trim();
    const resolution = document.getElementById("resolution_on_issue").innerText.trim();

    if (!issue) {
      showErrorToast("Issue/Query is required", "red");
      return;
    }

    const allSops = JSON.parse(localStorage.getItem("allSOPs")) || {};

    if (!originalKey && allSops[issue]) {
      showErrorToast("Issue/Query already exists!", "red");
      return;
    }

    if (originalKey && originalKey !== issue) {
      delete allSops[originalKey];
    }

    allSops[issue] = {
      Issue_or_Query: issue,
      resolution_on_issue: resolution
    };

    localStorage.setItem("allSOPs", JSON.stringify(allSops));
    showErrorToast(`SOP for \"${issue}\" saved successfully`, "green");

    document.querySelector(".form")?.remove();
    document.querySelector(".add_feild")?.remove();

    renderSopCards();
    document.getElementById("add_button").style.display = "inline-block";
    document.querySelector(".sop-grid").style.display = "grid";
    add_button.disabled = false;
  });
}
//function for messages
function showErrorToast(message, color) {
  const toast = document.createElement("div");
  toast.className = "toast-notification";
  toast.textContent = message;
  toast.style.backgroundColor = color;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("toast-exit");
    setTimeout(() => toast.remove(), 500);
  }, 3000);
}

// Search SOPs
const search_element = document.getElementById("input_search");
search_element.addEventListener("input", function () {
  const searchValue = search_element.value.toLowerCase();
  document.querySelectorAll(".sop-card").forEach(card => {
    const keyText = card.querySelector(".key_sir").textContent.toLowerCase();
    card.style.display = keyText.includes(searchValue) ? "block" : "none";
  });
});


const backatshowcards=document.getElementById("back_Button");
backatshowcards.addEventListener("click", function(){

  window.location.href="CodeTantra.html";
})