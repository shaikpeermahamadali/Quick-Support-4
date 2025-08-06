//checking credentials

// window.addEventListener("DOMContentLoaded", () => {
//   const credentials = JSON.parse(sessionStorage.getItem("credentials") || "{}");

//   if (!credentials.loginID || !credentials.password) {
   
//     window.location.href = "login.html";
//     return
//   }
//   window.location.href = "CodeTantra.html"; 
  
// });
  
  
  
  window.addEventListener('DOMContentLoaded', () => {
    const grid = document.querySelector('.sop-grid');

    // Clear the grid before rendering (optional, for re-renders)
    grid.innerHTML = '';

    // Loop through all keys in localStorage
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);

      // Create sop-card for each key
      const card = document.createElement('div');
      card.className = 'sop-card';
      card.innerHTML = `<h3 class="key_sir">${key}</h3>`;

      // Optional: add click handler
      card.addEventListener('click', () => {
        alert(`You clicked on: ${key}`);
        // You can do something else here, like navigate to a new page
      });

      grid.appendChild(card);
    }
  });

// search function
const search_element = document.getElementById("input_search");

search_element.addEventListener("input", function () {
  const searchValue = search_element.value.toLowerCase();
  const cards = document.querySelectorAll(".sop-card");

  cards.forEach(card => {
    const keyText = card.querySelector(".key_sir").textContent.toLowerCase();
    if (keyText.includes(searchValue)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});

const add_sop=dosument.querySelector(".add-sop-btn");
add_sop.addEventListener("click",()=>{

    
})
