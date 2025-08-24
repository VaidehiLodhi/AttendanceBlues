import "./dashboard.css";

console.log("dashboard loaded 😚");
const api_url = "http://localhost:3000"

// document.getElementById("logout").addEventListener("click", (e) => {
//     e.preventDefault();
//     localStorage.removeItem("token");
//     window.location.href="index.html";
// })

async function fetchTimetable() {
    const token = localStorage.getItem("token");
    console.log(token);
    if(!token) {
        alert("not logged in!!");
        window.location.href="index.html";
        return;
    }

    const res = await fetch(`${api_url}/timetable/`, {
        method: "GET",
        headers: {
            "Authorization": `Bearer ${token}`
        }
    });
    const data = await res.json()
    //console.log(data);
    if(data.error) {
        document.getElementById("nameProfile").innerText = data.error;
    } else {
        const name = data.name;
        document.getElementById("nameProfile").innerText = `${name.toUpperCase()}'S`;
    }

    //date
    const today = new Date();
    document.getElementById("dateText").innerText = today.toLocaleDateString();
}

fetchTimetable();

const triggers = document.querySelectorAll(".popover-trigger");

triggers.forEach(trigger => {
  const popoverId = trigger.getAttribute("data-popover");
  const popover = document.getElementById(popoverId);
  const closeBtn = popover.querySelector(".close-btn");

  // Position popover relative to button
  function positionPopover() {
    const rect = trigger.getBoundingClientRect();
    popover.style.top = `${rect.bottom + window.scrollY + 10}px`;
    popover.style.left = `${rect.left + window.scrollX}px`;
  }

  // Open/close toggle
  trigger.addEventListener("click", () => {
    const isActive = popover.classList.contains("active");
    document.querySelectorAll(".popover").forEach(p => p.classList.remove("active"));
    if (!isActive) {
      positionPopover();
      popover.classList.add("active");
    }
  });

  // Close button
  closeBtn.addEventListener("click", () => {
    popover.classList.remove("active");
  });

  // Close when clicking outside
  document.addEventListener("click", (e) => {
    if (!popover.contains(e.target) && e.target !== trigger) {
      popover.classList.remove("active");
    }
  });
});
