// //checking credentials

// window.addEventListener("DOMContentLoaded", () => {
//   const credentials = JSON.parse(sessionStorage.getItem("credentials") || "{}");

//   if (!credentials.loginID || !credentials.password) {
   
//     window.location.href = "login.html";
//     return
//   }
//   window.location.href = "CodeTantra.html"; 
  
// });
const Reports=document.getElementById("Reports").addEventListener("click",()=>{
  window.location.href="reports.html";
})
window.addEventListener('DOMContentLoaded', ()=>{

  const Team_Reports=document.querySelector(".Team_Reports");
  Team_Reports.style.display="none";
});


const Team_Work_Progress=document.getElementById("Team Work Progress");
Team_Work_Progress.addEventListener("click",()=>
{
  const Team_Reports=document.querySelector(".Team_Reports");
  Team_Reports.style.display="block";
})





const reportSection=document.querySelector(".report-section");
reportSection.style.display="none";
const fetch=document.getElementById("fetch").addEventListener("click",renderReport)

function renderReport() {
  const reportSection = document.querySelector(".report-section");

  const user = "mahamadalis@codetantra.in";
  const date = document.getElementById('entryDate').value;
  const data = JSON.parse(localStorage.getItem('workData') || '{}');

  if (!date) {
    showErrorToast(`Please select the date first`, "red");
    return;
  }
  
  reportSection.style.display = "block";
  const channels = ["WhatsApp", "Email", "calls", "works", "learnings"];

  document.querySelector("#report-pregress tbody").innerHTML = "";

  channels.forEach(channel => {
    const tableId = `report-${channel.toLowerCase()}`;
    const table = document.getElementById(tableId);
    if (!table) return;

    const tbody = table.querySelector("tbody");
    tbody.innerHTML = "";
    const caption = table.querySelector("caption");
    if (caption) caption.remove();

    const dayData = data[user]?.[date]?.[channel];
    if (dayData?.entries?.length) {
      const { entries, count } = dayData;
      const newCaption = document.createElement("caption");
      newCaption.textContent = `${channel}`;
      newCaption.style.fontWeight = "bold";
      newCaption.style.padding = "10px";
      table.insertBefore(newCaption, table.firstChild);

      entries.forEach(entry => {
        const row = document.createElement("tr");
        Object.values(entry).forEach(val => {
          const td = document.createElement("td");
          td.textContent = val;
          row.appendChild(td);
        });
        tbody.appendChild(row);
      });

      const row_progress = document.createElement("tr");
      const ChanelNameInProgress = document.createElement("td");
      const ChanelCount = document.createElement("td");
      ChanelNameInProgress.textContent = channel;
      ChanelCount.textContent = count;
      row_progress.appendChild(ChanelNameInProgress);
      row_progress.appendChild(ChanelCount);
      document.querySelector("#report-pregress tbody").appendChild(row_progress);
    } else {
      table.style.display = "none";
    }
  });

  const table = document.getElementById("pregress_report");
  const rows = table.querySelectorAll("tbody tr");

  const domains = [];
  const counts = [];

  rows.forEach(row => {
    const cells = row.querySelectorAll("td");
    domains.push(cells[0].textContent);
    counts.push(parseInt(cells[1].textContent));
  });
  showErrorToast(`Fetched reports for the date ${date} successfully`, "green");
  const chartContainer = document.getElementById("queryChart").getContext("2d");
  if (window.myChart) window.myChart.destroy();

  window.myChart = new Chart(chartContainer, {
    type: 'bar',
    data: {
      labels: domains,
      datasets: [{
        label: 'Query Count',
        data: counts,
        backgroundColor: 'rgba(54, 162, 235, 0.6)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });
  
}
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


// ================================================================registrationForm====================================================================================

const Register_New_Team_member = document.getElementById("Register New Team member");

Register_New_Team_member.addEventListener("click", () => {
  const container = document.createElement("div");
  container.className = "count";

  container.innerHTML = `
    <h2>User Registration</h2>
    <form id="registrationForm">
      <label for="name">User Name:</label>
      <input type="text" id="name" required>

      <label for="userid">User ID:</label>
      <input type="email" id="userid" required>

      <div>
        <label for="role">Role:</label>
        <select id="role" name="role" required>
          <option value="">Select Role</option>
          <option value="Member">Member</option>
          <option value="Lead">Lead</option>
        </select>
      </div>

      <label for="lead">Team Lead:</label>
      <input type="email" id="lead" required>

      <label for="password">Password:</label>
      <input type="password" id="password" required>

      <button type="submit" id="submit">Register</button>
    </form>
  `;

  const main = document.querySelector(".main");
  main.appendChild(container);

  
  document.getElementById("registrationForm").addEventListener("submit", function (event) {
    event.preventDefault(); // prevent page reload

    const name = document.getElementById("name").value.trim();
    const userid = document.getElementById("userid").value.trim();
    const role = document.getElementById("role").value.trim();
    const lead = document.getElementById("lead").value.trim();
    const password = document.getElementById("password").value;

    const newUser = {
      "User Name": name,
      "userID": userid,
      "role": role,
      "Team Lead": lead,
      "Password": password
    };

    const usersData = JSON.parse(localStorage.getItem("usersData") || "{}");
    usersData[userid] = newUser;
    localStorage.setItem("usersData", JSON.stringify(usersData));

    alert("User Registered Successfully!");
    this.reset(); // clear the form
  });
});
