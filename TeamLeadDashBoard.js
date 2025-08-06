





const TeamRegistrationsContainer=document.querySelector(".TeamRegistrations-container");
TeamRegistrationsContainer.style.display="grid";

const TeamWork=document.getElementById("TeamWork");
TeamWork.addEventListener("click",()=>{
    const TeamWorkHeading=document.getElementById("TeamWorkHeading");
    const DailyWorkUpdateManagerHeading=document.getElementById("DailyWorkUpdateManagerHeading");
    const reportHeading=document.getElementById("reportHeading");
    DailyWorkUpdateManagerHeading.style.display="none";
    TeamWorkHeading.style.display="flex";
    reportHeading.style.display="none";
    const TeamRegistrationsContainer=document.querySelector(".TeamRegistrations-container");
    const reportContainer=document.querySelector(".report-container");
    const DailyWorkUpdateManagerContainer=document.querySelector(".DailyWorkUpdateManager-container");
    TeamRegistrationsContainer.style.display="none";
    reportContainer.style.display="none";
    DailyWorkUpdateManagerContainer.style.display="none";
    const TeamWorkContainer=document.querySelector(".TeamWork-container");
    TeamWorkContainer.style.display="grid";
    TeamWorkContainer.innerHTML=`
    <div class="card" role="button" id="addDomain">Daily Wise Team progress Report</div>
    <div class="card" role="button" id="addQueryType">Date Range Team Progress Report</div>
    <div class="card" role="button" id="TeamPerformanceProgressReport">Team Performance Progress Report</div>
    `;
   
    
})

const DailyWorkUpdateManager=document.getElementById("DailyWorkUpdateManager");
DailyWorkUpdateManager.addEventListener("click",()=>{
    const TeamWorkHeading=document.getElementById("TeamWorkHeading");
    const DailyWorkUpdateManagerHeading=document.getElementById("DailyWorkUpdateManagerHeading");
    const reportHeading=document.getElementById("reportHeading");
    DailyWorkUpdateManagerHeading.style.display="flex";
    TeamWorkHeading.style.display="none";
    reportHeading.style.display="none";
    const TeamRegistrationsContainer=document.querySelector(".TeamRegistrations-container");
    const reportContainer=document.querySelector(".report-container");
    const TeamWorkContainer=document.querySelector(".TeamWork-container");
    TeamRegistrationsContainer.style.display="none";
    reportContainer.style.display="none";
    TeamWorkContainer.style.display="none";
    const DailyWorkUpdateManagerContainer=document.querySelector(".DailyWorkUpdateManager-container");
    DailyWorkUpdateManagerContainer.style.display="grid";
    DailyWorkUpdateManagerContainer.innerHTML=`
    <div class="card" role="button" id="addDomain">Add Domain</div>
    <div class="card" role="button" id="addQueryType">Add Query Type</div>
    <div class="card" role="button" id="addDomain">Add Issue Type</div>
    `;

    document.getElementById("addDomain").addEventListener("click",()=>{
      window.location.href="AddDomain.html";
    })
})

const SupportQuerysReports=document.getElementById("SupportQuerysReports");
SupportQuerysReports.addEventListener("click",()=>{
    const TeamWorkHeading=document.getElementById("TeamWorkHeading");
    const DailyWorkUpdateManagerHeading=document.getElementById("DailyWorkUpdateManagerHeading");
    const reportHeading=document.getElementById("reportHeading");
    DailyWorkUpdateManagerHeading.style.display="none";
    TeamWorkHeading.style.display="none";
    reportHeading.style.display="flex";
    const TeamRegistrationsContainer=document.querySelector(".TeamRegistrations-container");
    const DailyWorkUpdateManagerContainer=document.querySelector(".DailyWorkUpdateManager-container");
    const TeamWorkContainer=document.querySelector(".TeamWork-container");
    TeamRegistrationsContainer.style.display="none";
    DailyWorkUpdateManagerContainer.style.display="none";
    TeamWorkContainer.style.display="none";
    const reportContainer=document.querySelector(".report-container");
    reportContainer.style.display="grid";
    reportContainer.innerHTML=`
    <div class="card" role="button" id="DomainVSChanelQueryCount">Domain VS Chanel Query Count</div>
    <div class="card" role="button" id="DomainWiseQueryTyeAndTheirCountReport">Domain Wise QueryTye and their count report</div>
    <div class="card" role="button" id="DomainWiseIssueTypeReport">Domain Wise Issue Type Report</div>
    <div class="card" role="button" id="AverageQueryResolutionTimeReport">Average Query Resolution Time Report</div>
    `;
    const DomainVSChanelQueryCount1=document.getElementById("DomainVSChanelQueryCount");
    DomainVSChanelQueryCount1.addEventListener("click",()=>{
    
      window.location.href="DomainvsChanelReport.html";
    })
    const DomainWiseQueryTyeAndTheirCountReport=document.getElementById("DomainWiseQueryTyeAndTheirCountReport");
    DomainWiseQueryTyeAndTheirCountReport.addEventListener("click",()=>{
    
      window.location.href="QueryTypeReport.html";
    })
})


const TeamRegistrations=document.getElementById("TeamRegistrations");
TeamRegistrations.addEventListener("click",()=>{
    const TeamWorkHeading=document.getElementById("TeamWorkHeading");
    const DailyWorkUpdateManagerHeading=document.getElementById("DailyWorkUpdateManagerHeading");
    const reportHeading=document.getElementById("reportHeading");
    DailyWorkUpdateManagerHeading.style.display="none";
    TeamWorkHeading.style.display="none";
    reportHeading.style.display="none";
    const reportContainer=document.querySelector(".report-container");
    const DailyWorkUpdateManagerContainer=document.querySelector(".DailyWorkUpdateManager-container");
    const TeamWorkContainer=document.querySelector(".TeamWork-container");
  
    DailyWorkUpdateManagerContainer.style.display="none";
    TeamWorkContainer.style.display="none";
    reportContainer.style.display="none";
    const TeamRegistrationsContainer=document.querySelector(".TeamRegistrations-container");
    TeamRegistrationsContainer.style.display="grid";
    TeamRegistrationsContainer.innerHTML=`<h1>Team Registrations</h1>
   <div class="container">
    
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

      <button  id="submit">Register</button>
    </form>
  </div>`;
 
  document.getElementById("submit").addEventListener("click", function () {
  
  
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
  
    // Get existing data
    const usersData = JSON.parse(localStorage.getItem("usersData") || "{}");
  
    // Add new user
    usersData[userid] = newUser;
 
    // Save updated data
    localStorage.setItem("usersData", JSON.stringify(usersData));
  
    
    
    document.getElementById("registrationForm").reset();
    showErrorToast(`Team Memeber ${name} Registered Successfully`, "green");
  });

  
})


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
  

  //=================================================================Query reports trihering when its called========================================================


// function fun(){alert("munna")}