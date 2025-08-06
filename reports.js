//checking credentials



// window.addEventListener("DOMContentLoaded",()=>{
//     const Lead=document.querySelector(".TeamLeadDashBoard");
// const creds = JSON.parse(sessionStorage.getItem("credentials") || "{}");
//     const usersData = JSON.parse(localStorage.getItem("usersData") || "{}");
//     const role = usersData[creds.loginID].role;
//     // console.log(creds.loginID, creds.password);
//     if(role==="Member"){
//    Lead.style.display="none";
//     }
//     if(role==="Lead")
//     {
//         Lead.style.display="block";
//     }
// })



const Quick=document.getElementById("DomainVSChanelQueryCount");
Quick.addEventListener("click",function(){
    window.location.href="DomainvsChanelReport.html";
});

const DomainWiseQueryTyeAndTheirCountReport=document.getElementById("DomainWiseQueryTyeAndTheirCountReport");
DomainWiseQueryTyeAndTheirCountReport.addEventListener("click",function(){
    window.location.href="QueryTypeReport.html";
});
const sop=document.getElementById("domainSOPs");
sop.addEventListener("click",function(){
    window.location.href="sop.html";
});

const sheet=document.getElementById("sheetRepo");
sheet.addEventListener("click",function(){
    window.location.href="SheetRepository.html";
});
const knowledge=document.getElementById("knowledgeBase");
knowledge.addEventListener("click",function(){
    window.location.href="knowledgeBase.html";
});
const dailyWorkUpdate=document.getElementById("dailyWorkUpdate");
dailyWorkUpdate.addEventListener("click",function(){
    window.location.href="WorkUpdateUser.html";
});

const Lead=document.getElementById("TeamLeadDashBoard");
Lead.addEventListener("click",function(){
    
    window.location.href="WorkUpdateTL.html";


});
// window.addEventListener("DOMContentLoaded", () => {
//     const credentials = JSON.parse(sessionStorage.getItem("credentials") || "{}");
  
//     if (!credentials.loginID || !credentials.password) {
     
//       window.location.href = "login.html";
//       return
//     }
//     window.location.href = "CodeTantra.html"; 
    
//   });