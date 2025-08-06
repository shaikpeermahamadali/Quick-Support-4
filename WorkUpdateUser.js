// JavaScript File: WorkUpdateUser.js
// document.querySelector('timeInput').addEventListener('focus', function () {
//   this.showPicker && this.showPicker(); // modern browsers
// });
document.addEventListener("DOMContentLoaded", function () {
  document.body.addEventListener("keydown", function (e) {
    const active = document.activeElement;
    if (!["INPUT", "TEXTAREA", "SELECT"].includes(active.tagName) || e.shiftKey || e.ctrlKey || e.metaKey) return;

    const visibleFields = Array.from(
      active.closest("form")?.querySelectorAll("input:not([type='hidden']):not([disabled]), textarea, select") || []
    ).filter((el) => el.offsetParent !== null);

    const index = visibleFields.indexOf(active);
    if (index === -1) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      visibleFields[index + 1]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      visibleFields[index - 1]?.focus();
    }
  });

  document.getElementById("fetch").addEventListener("click", renderReport);
});

function showForm(channel) {
  const AllDomains=JSON.parse(localStorage.getItem("AllDomains")||'{}');
  let DomainOptions="";
  Object.keys(AllDomains).forEach(key=>{
    DomainOptions+=`<option value="${key}">${key}</option>`;
    console.log(key);
  })
  
  const section = document.getElementById('form-section');
  const templates = {
    "WhatsApp": `
      <h2>${channel}</h2>
      <form onsubmit="saveData(event, '${channel}')">
        <div class="form-group">
    <label for="domain">Domain:</label>
    <select id="domain">
    <option value="">-- Select Domain --</option>
    ${DomainOptions}
    </select>
     
  </div>

  <div class="form-group time-wrapper">
  <label for="receivedTime">Query Received Time:</label>
    <input id="receivedTime" type="time" class="timeInput" required>
    
  </div>

  <div class="form-group">
    <label for="ackTime">Query Acknowledge Time:</label>
    <input placeholder="Query Acknowledge Time" id="ackTime" type="time">
  </div>

  <div class="form-group">
    <label for="resolveDate">Query Resolve Date:</label>
    <input placeholder="Query Resolve Date" id="resolveDate" type="date">
  </div>

  <div class="form-group">
    <label for="resolveTime">Query Resolve Time:</label>
    <input placeholder="Query Resolve Time" id="resolveTime" type="time">
  </div>

  <div class="form-group">
    <label for="queryType">Query Type:</label>
    <input placeholder="Query Type" id="queryType">
  </div>

  <div class="form-group">
  <label for="issueType">Issue Type:</label>
  <select id="issueType">
    <option value="">-- Select Issue Type --</option>
    <option value="technical">Technical</option>
    <option value="non-technical">Non technical</option>
    <option value="unknown">Unknown</option>
  </select>
</div>
<button type="submit">Submit</button>
      </form>
    `,
    "Email": `
      <h2>${channel}</h2>
      <form onsubmit="saveData(event, '${channel}')">
         <div class="form-group">
    <label for="domain">Domain:</label>
    <select id="domain">
    <option value="">-- Select Domain --</option>
    ${DomainOptions}
    </select>
     
  </div>

    <div class="form-group">
      <label for="receivedTime">E-mail Received Time:</label>
      <input id="receivedTime" type="time">
    </div>

    <div class="form-group">
      <label for="ackTime">E-mail Acknowledge Time:</label>
      <input id="ackTime" type="time">
    </div>

    <div class="form-group">
      <label for="resolveDate">E-mail Resolve Date:</label>
      <input id="resolveDate" placeholder="Resolve Date">
    </div>

    <div class="form-group">
      <label for="resolveTime">E-mail Resolve Time:</label>
      <input id="resolveTime" type="time">
    </div>

    <div class="form-group">
      <label for="queryType">Query Type:</label>
      <input id="queryType" placeholder="Query Type">
    </div>

    <div class="form-group">
      <label for="issueType">Issue Type:</label>
      <input id="issueType" placeholder="Issue Type">
    </div>

    <div class="form-group">
      <label for="cc">Duplicate OR CC:</label>
      <input id="cc" placeholder="Duplicate OR CC">
    </div>

    <div class="form-group">
      <label for="status">Status:</label>
      <input id="status" placeholder="Status">
    </div>
        <button type="submit">Submit</button>
      </form>
    `,
    "calls": `
      <h2>${channel}</h2>
      <form onsubmit="saveData(event, '${channel}')">
         <div class="form-group">
    <label for="domain">Domain:</label>
    <select id="domain">
    <option value="">-- Select Domain --</option>
    ${DomainOptions}
    </select>
     
  </div>

<div class="form-group">
  <label for="clientNumber">Client Number:</label>
  <input placeholder="Client Number" id="clientNumber">
</div>

<div class="form-group">
  <label for="slotIntervals">Slot Intervals:</label>
  <input placeholder="Slot Intervals" id="slotIntervals">
</div>

<div class="form-group">
  <label for="callType">Call Type:</label>
  <input placeholder="Call Type" id="callType">
</div>

<div class="form-group">
  <label for="queryType">Query Type:</label>
  <input placeholder="Query Type" id="queryType">
</div>

<div class="form-group">
  <label for="issueType">Issue Type:</label>
  <input placeholder="Issue Type" id="issueType">
</div>


  <button type="submit">Submit</button>

      </form>
    `,
    "works": `
      <h2>${channel}</h2>
      <form onsubmit="saveData(event, '${channel}')">
       <div class="form-group">
  <label for="WorkReceivedTime">Work Received Time:</label>
  <input placeholder="Work Received Time" id="WorkReceivedTime">
</div>

<div class="form-group">
  <label for="WorkResolveDate">Work Resolve Date:</label>
  <input placeholder="Work Resolve Date" id="WorkResolveDate">
</div>

<div class="form-group">
  <label for="WorkResolveTime">Work Resolve Time:</label>
  <input placeholder="Work Resolve Time" id="WorkResolveTime">
</div>

<div class="form-group">
  <label for="WorkName">Work Name:</label>
  <input placeholder="Work Name" id="WorkName">
</div>
        <button type="submit">Submit</button>
      </form>
    `,
    "learnings": `
      <h2>${channel}</h2>
      <form onsubmit="saveData(event, '${channel}')">
        <div class="form-group">
  <label for="topic">Topic / Learning Point:</label>
  <input placeholder="Enter the Topic or thing you Learned" id="topic">
</div>
        <button type="submit">Submit</button>
      </form>
    `
  };
  
  section.innerHTML = templates[channel] || '';
  
}

function saveData(e, channel) {
  e.preventDefault();

  const user = "mahamadalis@codetantra.in";
  const date = document.getElementById('DateOfEntry').value;
  if (!date) {
    showErrorToast("Please select the date first", "red");
    return;
  }

  const data = JSON.parse(localStorage.getItem('workData') || '{}');

  if (!data[user]) data[user] = {};
  if (!data[user][date]) data[user][date] = {};
  if (!data[user][date][channel]) data[user][date][channel] = { entries: [], count: 0 };

  const getValue = id => document.getElementById(id)?.value || "";
  let entry;

  if (channel === "WhatsApp") {
    entry = {
      domain: getValue('domain'),
      receivedTime: getValue('receivedTime'),
      ackTime: getValue('ackTime'),
      resolveDate: getValue('resolveDate'),
      resolveTime: getValue('resolveTime'),
      queryType: getValue('queryType'),
      issueType: getValue('issueType')
    };
  } else if (channel === "Email") {
    entry = {
      domain: getValue('domain'),
      receivedTime: getValue('receivedTime'),
      ackTime: getValue('ackTime'),
      resolveDate: getValue('resolveDate'),
      resolveTime: getValue('resolveTime'),
      queryType: getValue('queryType'),
      issueType: getValue('issueType'),
      cc: getValue('cc'),
      status: getValue('status')
    };
  } else if (channel === "calls") {
    entry = {
      domain: getValue('domain'),
      clientNumber: getValue('clientNumber'),
      slotIntervals: getValue('slotIntervals'),
      callType: getValue('callType'),
      queryType: getValue('queryType'),
      issueType: getValue('issueType')
    };
  } else if (channel === "works") {
    entry = {
      WorkReceivedTime: getValue('WorkReceivedTime'),
      WorkResolveDate: getValue('WorkResolveDate'),
      WorkResolveTime: getValue('WorkResolveTime'),
      WorkName: getValue('WorkName')
    };
  } else if (channel === "learnings") {
    entry = {
      topic: getValue('topic')
    };
  }

  data[user][date][channel].entries.push(entry);
  data[user][date][channel].count++;
  localStorage.setItem('workData', JSON.stringify(data));
  showErrorToast(`Submitted ${channel} Query successfully`, "green");
}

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
    if(!cells)
    {
      
    }
    domains.push(cells[0].textContent);
    counts.push(parseInt(cells[1].textContent));
  });
  showErrorToast(`Fetched reports for the date ${date} successfully`, "green");
  const chartContainer = document.getElementById("queryChart").getContext("2d");
  if (window.myChart) window.myChart.destroy();

  window.myChart = new Chart(chartContainer, {
    type: 'pie',
    data: {
      labels: domains,
      datasets: [{
        label: 'Query Count',
        data: counts,
       
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      // scales: {
      //   y: {
      //     beginAtZero: true
      //   }
      // }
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
