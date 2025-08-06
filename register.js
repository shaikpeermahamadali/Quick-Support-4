document.getElementById("registrationForm").addEventListener("submit", function (e) {
    e.preventDefault();
  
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
  
    alert("User Registered Successfully!");
    this.reset();
  });
  