console.log("SCRIPT LOADED");

/* =======================
   LOAD EVENTS
======================= */
async function loadEvents() {
  try {
    console.log("Loading events...");

    const res = await fetch("/events");
    const events = await res.json();

    console.log("Events from backend:", events);

    const list = document.getElementById("eventList");
    const select = document.getElementById("eventSelect");

    list.innerHTML = "";
    select.innerHTML = "";

    events.forEach((event) => {
      // List view
      const li = document.createElement("li");
      li.textContent = `${event.name} - ${event.hall} - ${event.date}`;
      list.appendChild(li);

      // Dropdown
      const option = document.createElement("option");
      option.value = event._id;
      option.textContent = event.name;
      select.appendChild(option);
    });
  } catch (err) {
    console.error("Error loading events:", err);
  }
}

// Load events on page load
loadEvents();

/* =======================
   REGISTER USER
======================= */
async function register() {
  console.log("REGISTER BUTTON CLICKED");

  const name = document.getElementById("userName").value.trim();
  const email = document.getElementById("userEmail").value.trim();
  const eventId = document.getElementById("eventSelect").value;

  if (!name || !email || !eventId) {
    alert("Please fill all fields");
    return;
  }

  try {
    const res = await fetch("/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, eventId }),
    });

    if (!res.ok) {
      throw new Error("Registration failed");
    }

    alert("Registered successfully!");

    // Clear inputs
    document.getElementById("userName").value = "";
    document.getElementById("userEmail").value = "";

    // Reload registrations
    loadRegistrations();
  } catch (err) {
    console.error("Registration error:", err);
    alert("Registration failed. Check console.");
  }
}

/* =======================
   LOAD REGISTRATIONS
======================= */
async function loadRegistrations() {
  try {
    const res = await fetch("/register");
    const registrations = await res.json();

    const list = document.getElementById("registrationList");
    list.innerHTML = "";

    registrations.forEach((r) => {
      const li = document.createElement("li");
      li.textContent = `${r.name} (${r.email}) → ${
        r.eventId
          ? `${r.eventId.name} - ${r.eventId.hall} - ${r.eventId.date}`
          : "Event deleted"
      }`;

      // Delete button
      const delBtn = document.createElement("button");
      delBtn.textContent = "Delete";
      delBtn.style.marginLeft = "10px";
      delBtn.onclick = async () => {
        try {
          const res = await fetch(`/register/${r._id}`, { method: "DELETE" });
          if (!res.ok) throw new Error("Delete failed");
          alert("Registration deleted!");
          loadRegistrations(); // refresh list
        } catch (err) {
          console.error("Delete error:", err);
          alert("Failed to delete registration");
        }
      };

      li.appendChild(delBtn);
      list.appendChild(li);
    });
  } catch (err) {
    console.error("Error loading registrations:", err);
  }
}

// Load registrations on page load
loadRegistrations();
