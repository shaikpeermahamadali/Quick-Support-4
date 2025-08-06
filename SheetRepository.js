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

function renderSopCards() {
  
  const grid = document.querySelector('.sop-grid');
  const back_ButtonAtAddSheet=document.getElementById("back_ButtonAtAddSheet");
  back_ButtonAtAddSheet.style.display="none";
  const back_ButtonAtEditSheet=document.getElementById("back_ButtonAtEditSheet");
  back_ButtonAtEditSheet.style.display="none";
 
  const allSheet = JSON.parse(localStorage.getItem("allSheet")) || {};

  grid.innerHTML = '';

  Object.keys(allSheet).forEach(key => {
    const data = allSheet[key];
    const card = document.createElement("div");
    card.className = "sop-card";
    
    const title = document.createElement("h3");
    title.className = "key_sir";
    title.textContent = key;

    const buttons = document.createElement("div");
    buttons.className = "edit-button-wrapper";
    buttons.innerHTML = `
      <button class="edit">Edit</button>
      <button class="deleteAtIssue">Delete</button>
    `;

    card.appendChild(title);
    card.appendChild(buttons);
    grid.appendChild(card);

    // Handle card click - open Sheet_Link in new tab
    card.addEventListener("click", (e) => {
      // Avoid opening link if button is clicked
      if (e.target.closest("button")) return;

      if (data.Sheet_Link) {
        window.open(data.Sheet_Link, "_blank");
      }
    });

    // Handle Edit
    buttons.querySelector(".edit").addEventListener("click", (e) => {
      e.stopPropagation();
      editSop(key, data);
    });

    // Handle Delete
    buttons.querySelector(".deleteAtIssue").addEventListener("click", (e) => {
      e.stopPropagation();
      deleteSop(key);
    });
  });
}

function editSop(key, data) {
 const backatshowcards=document.getElementById("back_Button");
  backatshowcards.style.display="none";
  const back_ButtonAtEditSheet=document.getElementById("back_ButtonAtEditSheet");
  back_ButtonAtEditSheet.style.display="flex";
  const main = document.querySelector(".main");
  document.querySelector(".sop-grid").style.display = "none";
  document.getElementById("add_button").style.display = "none";

  const form = document.createElement("div");
  form.classList.add("form");
  form.innerHTML = `
    <form>
      <div class="editor-container">
        <label><strong>Sheet Name:</strong></label>
        <div id="Sheet_Name" contenteditable="true" class="rich-editor">${data.Sheet_Name}</div>
      </div>
      <div class="editor-container">
        <label><strong>Sheet Link:</strong></label>
        <div id="Sheet_Link" contenteditable="true" class="rich-editor">${data.Sheet_Link}</div>
      </div>
    </form>
    <div class="add_feild">
      <button id="cancel_edit" class="cancelButtons">Cancel</button>
      <button id="submit_edit" class="submitButtons">Submit</button>
    </div>
  `;

  main.appendChild(form);

  document.getElementById("cancel_edit").addEventListener("click", () => {
    form.remove();
    document.querySelector(".sop-grid").style.display = "grid";
    document.getElementById("add_button").style.display = "inline-block";
    back_ButtonAtEditSheet.style.display="none";
    backatshowcards.style.display="flex";
  });
  document.getElementById("back_ButtonAtEditSheet").addEventListener("click", () => {
    form.remove();
    document.querySelector(".sop-grid").style.display = "grid";
    document.getElementById("add_button").style.display = "inline-block";
    back_ButtonAtEditSheet.style.display="none";
    backatshowcards.style.display="flex";
  });


  document.getElementById("submit_edit").addEventListener("click", () => {
    const updatedName = document.getElementById("Sheet_Name").innerText.trim();
    const updatedLink = document.getElementById("Sheet_Link").innerText.trim();

    if (!updatedName) {
      showErrorToast("Sheet name is required.", "red");
      return;
    }

    const allSheet = JSON.parse(localStorage.getItem("allSheet")) || {};

    if (updatedName !== key) {
      delete allSheet[key];
    }

    allSheet[updatedName] = {
      Sheet_Name: updatedName,
      Sheet_Link: updatedLink
    };

    localStorage.setItem("allSheet", JSON.stringify(allSheet));
    showErrorToast("Updated successfully", "green");
    form.remove();
    document.querySelector(".sop-grid").style.display = "grid";
    document.getElementById("add_button").style.display = "inline-block";
    back_ButtonAtEditSheet.style.display="none";
    backatshowcards.style.display="flex";
    renderSopCards();
  });
}

function deleteSop(key) {
  const allSheet = JSON.parse(localStorage.getItem("allSheet")) || {};
  if (confirm(`Are you sure you want to delete "${key}"?`)) {
    delete allSheet[key];
    localStorage.setItem("allSheet", JSON.stringify(allSheet));
    showErrorToast(`"${key}" deleted successfully`, "green");
    renderSopCards();
  }
}

document.getElementById("add_button").addEventListener("click", () => {
  
  const add_button=document.getElementById("add_button");
  const back_ButtonAtAddSheet=document.getElementById("back_ButtonAtAddSheet");
  back_ButtonAtAddSheet.style.display="flex";

  const search=document.querySelector(".search-box");
  search.style.display="none";
  
  add_button.style.display="none";
  const backatshowcards=document.getElementById("back_Button");
  backatshowcards.style.display="none";
  const grid=document.querySelector(".sop-grid");
  grid.style.display="none";
  const main = document.querySelector(".main");
  const form = document.createElement("div");

  form.className = "form";
  form.innerHTML = `
    <form>
      <div class="editor-container">
        <label>Sheet Name</label>
        <div id="Sheet_Name" contenteditable="true" class="rich-editor"></div>
      </div>
      <div class="editor-container">
        <label>Sheet Link</label>
        <div id="Sheet_Link" contenteditable="true" class="rich-editor"></div>
      </div>
    </form>
    <div class="add_feild">
       <button id="cancel_add" class="cancelButtons">Cancel</button>
      <button id="submit_add" class="submitButtons">Submit</button>
    </div>
  `;
  main.appendChild(form);
  document.getElementById("add_button").style.display = "none";

  document.getElementById("cancel_add").addEventListener("click", () => {
    search.style.display="flex";
  add_button.style.display="flex";
  backatshowcards.style.display="flex";
  back_ButtonAtAddSheet.style.display="none";

    
    form.remove();
    document.getElementById("add_button").style.display = "inline-block";
    grid.style.display="grid";
  });

  document.getElementById("back_ButtonAtAddSheet").addEventListener("click", () => {
    search.style.display="flex";
  add_button.style.display="flex";
  backatshowcards.style.display="flex";
  back_ButtonAtAddSheet.style.display="none";
  
    
    form.remove();
    document.getElementById("add_button").style.display = "inline-block";
    grid.style.display="grid";
  });

  document.getElementById("submit_add").addEventListener("click", () => {
   
    const issue = document.getElementById("Sheet_Name").innerText.trim();
    const link = document.getElementById("Sheet_Link").innerText.trim();

    if (!issue) {
      showErrorToast("Sheet name is required.", "red");
      return;
    }

    const allSheet = JSON.parse(localStorage.getItem("allSheet")) || {};

    if (allSheet[issue]) {
      showErrorToast("Sheet already exists.", "red");
      return;
    }

    allSheet[issue] = {
      Sheet_Name: issue,
      Sheet_Link: link
    };

    localStorage.setItem("allSheet", JSON.stringify(allSheet));
    showErrorToast(`"${issue}" added successfully`, "green");
    form.remove();
    document.getElementById("add_button").style.display = "inline-block";
    grid.style.display="grid";
    renderSopCards();
    search.style.display="flex";
    add_button.style.display="flex";
    backatshowcards.style.display="flex";
  });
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
  }, 3000);
}

const search_element = document.getElementById("input_search");
search_element.addEventListener("input", function () {
  const searchValue = search_element.value.toLowerCase();
  document.querySelectorAll(".sop-card").forEach(card => {
    const keyText = card.querySelector(".key_sir").textContent.toLowerCase();
    card.style.display = keyText.includes(searchValue) ? "flex" : "none";
  });
});


const backatshowcards=document.getElementById("back_Button");
backatshowcards.addEventListener("click", function(){

  window.location.href="CodeTantra.html";
})



