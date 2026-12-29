const screen = document.querySelector("#screen");
const nav = document.querySelector("#bottom-nav");
const drawerLayer = document.querySelector("#drawer-layer");
const modalLayer = document.querySelector("#modal-layer");
const photoInput = document.querySelector("#photo-input");

const icon = (name, cls = "tile-icon") => {
  const paths = {
    announce: '<path d="M13 20 5 22l-2-4 7-5M10 13 5 5l4-3 6 9M15 11l6-4v13l-7-5M8 14l4 7"/>',
    edu: '<path d="m3 9 9-5 9 5-9 5-9-5Z"/><path d="M6 11v6l6 3 6-3v-6M21 9v7"/><path d="M4 13h16v8H4z"/>',
    fee: '<path d="M4 17c3-1 5-4 6-6l2-2c1-1 3 0 2 2l-2 3c3-2 6-1 7 1l-5 6H8l-4-4Z"/><path d="m15 5 2-2m2 5 3-1M11 4l1-3"/>',
    attendance: '<rect x="5" y="4" width="15" height="18" rx="2"/><path d="M9 4V2h7v2M9 10l2 2 4-4M9 16l2 2 4-4M7 8h1M7 15h1"/>',
    assignment: '<rect x="6" y="3" width="14" height="19" rx="1"/><path d="M9 7h8M9 11h8M9 15h8M9 19h5"/><circle cx="4" cy="8" r="1"/><circle cx="4" cy="13" r="1"/><circle cx="4" cy="18" r="1"/>',
    results: '<rect x="4" y="3" width="16" height="19" rx="1"/><circle cx="12" cy="8" r="3"/><path d="M8 15h2v4H8zm5-2h2v6h-2zm4 2h1v4h-1zM7 12h2"/>',
    exam: '<path d="M5 3h12v18H5zM17 6h3v13h-3M8 7h6M8 11l1 1 2-2M8 16l1 1 2-2"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6M17 2v6M3 10h18"/><circle cx="17" cy="18" r="4"/>',
    events: '<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M7 2v4m10-4v4M6 9h12"/><circle cx="8" cy="21" r="2"/><circle cx="16" cy="21" r="2"/>',
    news: '<rect x="3" y="4" width="18" height="17" rx="1"/><path d="M6 8h7M6 11h12M6 14h12M6 17h8"/>',
    marks: '<path d="M4 4h13v17H4zM17 8h3v13"/><path d="m7 9 1 1 2-2m1 1h3m-7 4 1 1 2-2m1 1h3"/>',
    list: '<path d="M9 5h12M9 12h12M9 19h12"/><circle cx="4" cy="5" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="19" r="1"/>',
    grid: '<rect x="2" y="2" width="8" height="8" rx="1"/><rect x="14" y="2" width="8" height="8" rx="1"/><rect x="2" y="14" width="8" height="8" rx="1"/><rect x="14" y="14" width="8" height="8" rx="1"/>',
    profile: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 3-8 8-8s8 3 8 8"/>',
    search: '<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',
    scanner: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zm4 0h2v6h-2zm-4 4h2v2h-2z"/>',
    person: '<circle cx="8" cy="7" r="3"/><path d="M2 20c0-4 2-7 6-7 2 0 4 1 5 3m2-9 6 2-4 9-6-2 4-9Zm1 2-2 5"/>',
    appointment: '<path d="M4 11h16v9H4zM2 11l10-7 10 7M7 15h2m2 0h2m2 0h2"/>',
    transport: '<path d="M6 3h12v18H6zM9 7h6M9 11l1 1 2-2m2 1h2M9 16l1 1 2-2m2 1h2"/>',
    logout: '<path d="M10 4H4v16h6M14 8l4 4-4 4m4-4H8"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12h4"/>',
    edit: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/>',
  };
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.grid}</svg>`;
};

const defaultProfile = {
  name: "", studentId: "", program: "", father: "", mother: "", permanent: "",
  correspondence: "", contact: "", email: "", dob: "", gender: "", session: "",
  batch: "", section: "", tpc: "", hostel: "", warden: "", mess: "",
};
let profile = { ...defaultProfile, ...JSON.parse(localStorage.getItem("mpu-profile") || "{}") };
let profilePhoto = localStorage.getItem("mpu-profile-photo") || "";
let hasSavedProfile = localStorage.getItem("mpu-profile-saved") === "true";
let editOptionUnlocked = false;
let currentPage = "Dashboard";
let scannerStream = null;
let scannerReturnPage = "Dashboard";
let activeAssignmentTab = "Pending";
let badgeRefreshTimer = 0;

const menuItems = [
  ["Attendance", "menu-attendance", "Attendance"],
  ["Placement Barcode Scanner", "menu-placement", "Scanner"],
  ["Book Appointment", "menu-book", "Appointment"],
  ["Transport Preference", "menu-transport", "Transport"],
  ["Change UMS Password", "menu-password", "Password"],
  ["View Marks", "menu-marks", "View Marks"],
  ["Event Attendance", "menu-event", "Event Attendance"],
  ["Doctor Appointment", "menu-doctor", "Doctor Appointment"],
  ["Document Upload", "menu-document", "Document Upload"],
  ["Mess Meal Scan", "menu-mess-meal", "Mess"],
  ["Mess Food Scanner", "menu-mess-food", "Scanner"],
  ["Edit Profile", "menu-document", "EditProfile"],
];

const navItems = [
  ["Dashboard", "nav-dashboard"], ["Happenings", "nav-happenings"],
  ["RMS", "nav-rms"], ["View Marks", "nav-marks"],
];

function renderNav() {
  nav.innerHTML = navItems.map(([label, glyph]) => `
    <button class="nav-item ${currentPage === label ? "active" : ""}" data-page="${label}">
      <img class="nav-icon" src="./assets/${glyph}.png" alt="" /><span>${label}</span>
    </button>`).join("");
  nav.querySelectorAll("[data-page]").forEach(button => button.addEventListener("click", () => {
    showPage(button.dataset.page);
  }));
  nav.hidden = currentPage !== "Dashboard";
}

function header(title, { dark = false, left = "back", right = "" } = {}) {
  return `<header class="topbar ${dark ? "dark" : ""}">
    <button class="topbar-action" data-action="${left}" aria-label="${left === "menu" ? "Open menu" : "Go back"}">
      ${left === "menu" ? '<span class="hamburger"><span></span><span></span><span></span></span>' : "‹ Back"}
    </button>
    <div class="topbar-title">${title}</div>
    ${right || '<span style="width:36px"></span>'}
  </header>`;
}

function tile(label, glyph, count = "", page = label, selected = false) {
  const artwork = ["announce", "edu", "fee", "attendance", "assignment", "results", "exam", "calendar", "events"].includes(glyph)
    ? `<img class="tile-art" src="./assets/${glyph}.png" alt="" />`
    : icon(glyph);
  const hasCount = count !== "" && count !== null && count !== undefined;
  const counter = label === "Assignment" ? ' data-counter="assignments"'
    : label === "Results" ? ' data-counter="results"' : "";
  return `<button class="tile ${selected ? "selected" : ""}" data-open="${page}">
    ${hasCount ? `<span class="tile-count"${counter}>${count}</span>` : ""}
    ${artwork}
    <span class="tile-label">${label}</span>
  </button>`;
}

function nextWeek(timestamp) {
  const date = new Date(timestamp);
  date.setDate(date.getDate() + 7);
  return date.getTime();
}

function nextSixMonths(timestamp) {
  const date = new Date(timestamp);
  const day = date.getDate();
  date.setDate(1);
  date.setMonth(date.getMonth() + 6);
  const lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  date.setDate(Math.min(day, lastDay));
  return date.getTime();
}

function advanceCounter(storageKey, initialValue, step, precision, nextDue) {
  const now = Date.now();
  const stored = localStorage.getItem(storageKey);
  const state = stored ? JSON.parse(stored) : { value: initialValue, lastUpdated: now };
  let dueAt = nextDue(state.lastUpdated);
  while (dueAt <= now) {
    state.value = Number((state.value + step).toFixed(precision));
    state.lastUpdated = dueAt;
    dueAt = nextDue(state.lastUpdated);
  }
  localStorage.setItem(storageKey, JSON.stringify(state));
  return { value: state.value, nextDue: dueAt };
}

function refreshDashboardBadges() {
  if (currentPage !== "Dashboard") return;
  const scrollTop = screen.scrollTop;
  renderDashboard();
  renderNav();

  if ("serviceWorker" in navigator && window.isSecureContext) {
    navigator.serviceWorker.register("./service-worker.js").catch(error => {
      console.error("Could not register the MPU Touch offline app shell.", error);
    });
  }
  screen.scrollTop = scrollTop;
}

function scheduleBadgeRefresh(nextAt) {
  window.clearTimeout(badgeRefreshTimer);
  badgeRefreshTimer = window.setTimeout(refreshDashboardBadges, Math.max(0, nextAt - Date.now() + 25));
}

function renderDashboard() {
  const assignments = advanceCounter("mpu-assignments", 0, 2, 0, nextWeek);
  const results = advanceCounter("mpu-results", 9.09, 0.01, 2, nextSixMonths);
  screen.innerHTML = `${header("Dashboard", { left: "menu", right: `<button class="topbar-action bell" data-action="messages" aria-label="Notifications">${icon("bell", "")}<span class="badge">12</span></button>` })}
    <section class="dashboard-content">
      <div class="section-heading"><span>Today's Timetable</span><button class="gradient-pill" data-open="Mess">Your Dost</button></div>
      <div class="timetable">No TimeTable Available</div>
      <div class="subheading"><span>Add More Tiles</span><button aria-label="Add tiles" data-action="add-tiles">+</button></div>
      <p class="helper">Click on the plus button to add menu grids.</p>
      <div class="tile-grid">
        ${tile("Announce", "announce", "15", "Happenings")}
        ${tile("Edu Revolution", "edu", "", "Edu Revolution", true)}
        ${tile("Fee Statement", "fee", "", "Fee Statement")}
        ${tile("Attendance", "attendance", "94 %", "Attendance")}
        ${tile("Assignment", "assignment", assignments.value, "Assignment")}
        ${tile("Results", "results", results.value.toFixed(2), "Results")}
        ${tile("Exam", "exam", "0", "Exam")}
        ${tile("Calendar", "calendar", "", "Calendar")}
        ${tile("Events", "events", "", "Happenings")}
      </div>
    </section>`;
  scheduleBadgeRefresh(Math.min(assignments.nextDue, results.nextDue));
}

function profileValue(key, fallback = "") {
  return (profile[key] || "").trim() || fallback;
}
function field(label, key, editing, multiline = false) {
  const value = profile[key] || "";
  return `<div class="profile-field"><strong>${label}</strong>${editing
    ? multiline
      ? `<textarea data-profile="${key}" placeholder="Enter ${label.toLowerCase()}">${escapeHtml(value)}</textarea>`
      : `<input data-profile="${key}" value="${escapeHtml(value)}" placeholder="Enter ${label.toLowerCase()}" />`
    : `<span class="profile-value">${escapeHtml(profileValue(key)) || "&nbsp;"}</span>`}</div>`;
}
function group(title, fields) {
  return `<section class="profile-group"><div class="profile-group-title">${title}</div><div class="profile-fields">${fields}</div></section>`;
}
let editingProfile = false;
function renderProfile() {
  const photo = profilePhoto ? `<img src="${profilePhoto}" alt="Profile photo" />` : icon("profile", "");
  const showEdit = !hasSavedProfile || editOptionUnlocked || editingProfile;
  screen.innerHTML = `${header("Profile", { dark: true, right: `<button class="topbar-action qr-button" data-action="qr">(QR)</button>` })}
    <div class="page-content">
      ${showEdit ? `<div class="profile-toolbar"><span></span><button data-action="edit-profile">${editingProfile ? "Save" : `${icon("edit", "")} Edit`}</button></div>` : ""}
      <section class="profile-card">
        <button class="profile-photo" data-action="pick-photo" aria-label="Choose profile photo">${photo}</button>
        ${editingProfile ? `<div class="profile-fields">
          <div class="profile-field"><strong>Name</strong><input data-profile="name" value="${escapeHtml(profile.name)}" placeholder="Enter your name" /></div>
          <div class="profile-field"><strong>Student ID</strong><input data-profile="studentId" value="${escapeHtml(profile.studentId)}" placeholder="Enter your student ID" /></div>
        </div>` : `<div class="profile-card-name">${escapeHtml(profile.name || "Your Name")}${profile.studentId ? ` · ${escapeHtml(profile.studentId)}` : ""}</div>`}
        <div class="profile-card-program">${escapeHtml(profile.program || "Add your program and year")}</div>
      </section>
      ${group("Basic", [
        field("Father's Name", "father", editingProfile),
        field("Mother's Name", "mother", editingProfile),
        field("Permanent Address", "permanent", editingProfile, true),
        field("Correspondence Address", "correspondence", editingProfile, true),
        field("Contact No.", "contact", editingProfile),
        field("Email", "email", editingProfile),
        field("Date Of Birth", "dob", editingProfile),
        field("Student Gender", "gender", editingProfile),
      ].join(""))}
      ${group("Academic Details", [
        field("Program", "program", editingProfile),
        field("Admission Session", "session", editingProfile),
        field("Batch", "batch", editingProfile),
        field("Section", "section", editingProfile),
        field("TPC", "tpc", editingProfile),
      ].join(""))}
      ${group("Hostel Details", [
        field("Hostel", "hostel", editingProfile, true),
        field("Warden", "warden", editingProfile),
        field("Allocated Mess", "mess", editingProfile),
      ].join(""))}
      ${editingProfile ? `<button class="gradient-pill" data-action="pick-photo">Choose profile photo</button>` : ""}
    </div>`;
}

const messages = [
  ["University Data Collection – Campus Ambassador Programme Details", "Dear Student,The University is collecting information from students who are currently associated with the Campus Ambassador Programme...", "Saurav Singh", "Dec 29, 2026"],
  ["Room Cleaning", "Dear Student,Housekeeping service for your room is scheduled for today. After completion of the service, please share your feedback...", "Administrator", "Dec 28, 2026"],
  ["Register Now for AWS Sponsored Student AI Bootcamp and Win Exciting Rewards", "Dear Student,An exciting learning opportunity is here. Amazon Web Services is sponsoring this bootcamp...", "Saurav Singh", "Dec 28, 2026"],
  ["LPU Achievers Meet", "Dear Students,Registrations for LPU Achievers' Meet 2027 are now open! If you have an achievement to share, register now...", "Dr.Rachit Garg", "Dec 28, 2026"],
  ["Mandatory to Complete Term Registration for Section Allocation", "Dear Student, please complete your term registration to confirm your section allocation.", "University", "Dec 27, 2026"],
];
function renderMessages() {
  screen.innerHTML = `${header("My Messages", { dark: true, right: `<button class="topbar-action" aria-label="Calendar">${icon("calendar", "")}</button>` })}
    <div class="page-content"><label class="searchbar">${icon("search", "")}<input id="message-search" placeholder="Search" aria-label="Search messages" /></label>
    <div id="messages-list">${messageCards(messages)}</div></div>`;
  const search = screen.querySelector("#message-search");
  search.addEventListener("input", () => {
    const query = search.value.toLowerCase();
    screen.querySelector("#messages-list").innerHTML = messageCards(messages.filter(row => row.join(" ").toLowerCase().includes(query)));
  });
}
function messageCards(rows) {
  return rows.length ? rows.map(([title, body, sender, date]) => `<article class="message-card">
    <div class="message-title">${escapeHtml(title)}</div><div class="message-preview">${escapeHtml(body)}</div>
    <div class="message-meta">${escapeHtml(sender)} (${escapeHtml(date)})</div></article>`).join("") : `<div class="empty-state">No messages found</div>`;
}

const assignmentData = {
  Pending: [["Data Structures", "Assignment 2: Trees and Graphs", "Due: 12 Jan 2027", "Not submitted"]],
  Submitted: [["Programming Fundamentals", "Lab exercise 6", "Submitted: 21 Dec 2026", "Submitted"]],
  Evaluated: [["Digital Electronics", "Worksheet 3", "Evaluated: 18 Dec 2026", "Graded"]],
  "All Assignments": [["Data Structures", "Assignment 2: Trees and Graphs", "Due: 12 Jan 2027", "Not submitted"], ["Programming Fundamentals", "Lab exercise 6", "Submitted: 21 Dec 2026", "Submitted"]],
};
function renderAssignments() {
  const tabs = ["Pending", "Submitted", "Evaluated", "All Assignments"];
  const rows = assignmentData[activeAssignmentTab] || [];
  screen.innerHTML = `${header("Assignment", { dark: true })}
    <div class="page-content"><div class="assignment-tabs">${tabs.map(tab => `<button class="assignment-tab ${tab === activeAssignmentTab ? "active" : ""}" data-assignment-tab="${tab}">${tab}</button>`).join("")}</div>
    ${rows.map(row => `<article class="assignment-card"><h3>${row[0]}</h3><p>${row[1]}</p><p>${row[2]}</p><p class="assignment-status">${row[3]}</p></article>`).join("")}
    </div>`;
  screen.querySelectorAll("[data-assignment-tab]").forEach(button => button.addEventListener("click", () => {
    activeAssignmentTab = button.dataset.assignmentTab;
    renderAssignments();
  }));
}

function renderMess() {
  screen.innerHTML = `${header("Mess Coupon", { dark: true, right: `<button class="meal-history" data-action="meal-history">Meal History</button>` })}
    <div class="page-content">
      <section class="mess-profile">
        <button class="profile-photo" data-open="Profile" aria-label="Open profile">${profilePhoto ? `<img src="${profilePhoto}" alt="" />` : icon("profile", "")}</button>
        <div class="profile-card-name">${escapeHtml(profile.name || "Your Name")}${profile.studentId ? ` ${escapeHtml(profile.studentId)}` : ""}</div>
        <div class="mess-detail"><strong>Father's Name</strong>${escapeHtml(profile.father || "Add your details in Profile")}</div>
        <div class="mess-detail"><strong>Mother's Name</strong>${escapeHtml(profile.mother || "Add your details in Profile")}</div>
        <div class="mess-detail"><strong>Program Name</strong>${escapeHtml(profile.program || "Add your details in Profile")}</div>
        <div class="mess-detail"><strong>Hostel</strong>${escapeHtml(profile.hostel || "Add your details in Profile")}</div>
      </section>
      <section class="meal-area"><p class="meal-instruction">Tap on the meal name to scan and avail food.</p>
        <button class="rate-us" data-action="rate">⭐ RATE US</button>
        <div class="meal-grid">${["BreakFast", "Lunch", "Dinner", "Tea"].map(meal => `<button class="meal-button" data-meal="${meal}">${meal} →</button>`).join("")}</div>
      </section>
    </div>`;
}

function openScanner(label = "Mess Food Scanner") {
  scannerReturnPage = currentPage;
  currentPage = "Scanner";
  renderNav();
  modalLayer.innerHTML = `<section class="scanner" role="dialog" aria-label="${label}">
    <div class="scanner-fallback"></div><div class="scanner-label">${label}</div>
    <button class="scanner-close" aria-label="Close scanner">×</button></section>`;
  const close = modalLayer.querySelector(".scanner-close");
  close.addEventListener("click", closeScanner);
  if (navigator.mediaDevices?.getUserMedia) {
    navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" } }, audio: false })
      .then(stream => {
        scannerStream = stream;
        const video = document.createElement("video");
        video.autoplay = true;
        video.playsInline = true;
        video.srcObject = stream;
        const fallback = modalLayer.querySelector(".scanner-fallback");
        if (fallback) fallback.replaceWith(video);
      })
      .catch(() => showToast("Camera unavailable — scanner preview shown"));
  } else {
    showToast("Camera unavailable — scanner preview shown");
  }
}
function closeScanner() {
  if (scannerStream) {
    scannerStream.getTracks().forEach(track => track.stop());
    scannerStream = null;
  }
  modalLayer.innerHTML = "";
  showPage(scannerReturnPage);
}

function showPage(page) {
  if (page === "Scanner") { openScanner(); return; }
  if (page === "EditProfile") {
    editOptionUnlocked = true;
    page = "Profile";
  }
  drawerLayer.innerHTML = "";
  screen.scrollTop = 0;
  currentPage = page;
  if (page === "Dashboard") renderDashboard();
  else if (page === "Profile") { editingProfile = false; renderProfile(); }
  else if (page === "Happenings" || page === "My Messages") renderMessages();
  else if (page === "Assignment") renderAssignments();
  else if (page === "Mess") renderMess();
  else if (page === "View Marks") renderSimple(page, "Your marks will appear here.");
  else if (page === "RMS") renderSimple(page, "Request Management System");
  else renderSimple(page, `${page} details will appear here.`);
  renderNav();
}
function renderSimple(page, message) {
  screen.innerHTML = `${header(page, { dark: true })}<div class="empty-state">${message}</div>`;
}

function openDrawer() {
  const picture = profilePhoto ? `<img src="${profilePhoto}" alt="" />` : icon("profile", "");
  drawerLayer.innerHTML = `<div class="drawer-shade" data-action="close-drawer"></div><aside class="drawer">
    <div class="drawer-profile" data-action="open-profile"><div class="avatar">${picture}</div>
      <div class="drawer-name">${escapeHtml(profile.name || "Your Name")}</div>
      <div class="drawer-id">${escapeHtml(profile.studentId || "Student ID")}</div>
      <div class="drawer-program">${escapeHtml(profile.program || "Add your program details")}</div>
    </div>
    <label class="drawer-search">${icon("search", "")}<input id="drawer-search" placeholder="Search" aria-label="Search menu" /></label>
    <div class="drawer-body" id="drawer-items"></div>
    <button class="logout" data-action="logout">Logout　${icon("logout", "")}</button>
  </aside>`;
  renderMenuItems("");
  drawerLayer.querySelector("#drawer-search").addEventListener("input", event => renderMenuItems(event.target.value));
  drawerLayer.addEventListener("click", handleAction);
}
function renderMenuItems(query) {
  const normalizedQuery = query.toLowerCase().trim();
  const filtered = menuItems.filter(([label]) =>
    label.toLowerCase().includes(normalizedQuery) && (label !== "Edit Profile" || normalizedQuery.includes("edit"))
  );
  drawerLayer.querySelector("#drawer-items").innerHTML = filtered.map(([label, artwork, page]) => `<div class="menu-row" data-menu-page="${page}"><img class="menu-icon" src="./assets/${artwork}.png" alt="" /><span>${label}</span></div>`).join("");
  drawerLayer.querySelectorAll("[data-menu-page]").forEach(row => row.addEventListener("click", () => showPage(row.dataset.menuPage)));
}

function handleAction(event) {
  const actionTarget = event.target.closest("[data-action]");
  const openTarget = event.target.closest("[data-open]");
  const mealTarget = event.target.closest("[data-meal]");
  if (actionTarget) {
    const action = actionTarget.dataset.action;
    if (action === "menu") openDrawer();
    else if (action === "close-drawer") drawerLayer.innerHTML = "";
    else if (action === "open-profile") showPage("Profile");
    else if (action === "messages") showPage("Happenings");
    else if (action === "add-tiles") showToast("More tiles can be added from the menu");
    else if (action === "pick-photo") photoInput.click();
    else if (action === "edit-profile") saveOrEditProfile();
    else if (action === "meal-history") renderSimple("Meal History", "Your meal history will appear here.");
    else if (action === "rate") showToast("Thank you for your feedback!");
    else if (action === "qr") showToast("QR code preview is unavailable");
    else if (action === "logout") showToast("You are using the MPU Touch preview");
    else showPage("Dashboard");
    return;
  }
  if (openTarget) { showPage(openTarget.dataset.open); return; }
  if (mealTarget) { openScanner(`${mealTarget.dataset.meal} · Scan to avail food`); }
}
function saveOrEditProfile() {
  if (!editingProfile) {
    editingProfile = true;
    renderProfile();
    return;
  }
  screen.querySelectorAll("[data-profile]").forEach(input => { profile[input.dataset.profile] = input.value.trim(); });
  localStorage.setItem("mpu-profile", JSON.stringify(profile));
  localStorage.setItem("mpu-profile-saved", "true");
  hasSavedProfile = true;
  editOptionUnlocked = false;
  editingProfile = false;
  renderProfile();
  showToast("Profile saved");
}
function showToast(message) {
  const existing = document.querySelector(".toast");
  if (existing) existing.remove();
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  document.body.append(toast);
  window.setTimeout(() => toast.remove(), 2200);
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

photoInput.addEventListener("change", async () => {
  const file = photoInput.files?.[0];
  if (!file) return;
  try {
    const image = await createImageBitmap(file);
    const scale = Math.min(1, 512 / Math.max(image.width, image.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(image.width * scale);
    canvas.height = Math.round(image.height * scale);
    canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
    image.close();
    profilePhoto = canvas.toDataURL("image/jpeg", 0.82);
    localStorage.setItem("mpu-profile-photo", profilePhoto);
    if (currentPage === "Profile") renderProfile();
    else if (currentPage === "Mess") renderMess();
    showToast("Profile photo updated");
  } catch (error) {
    console.error("Could not load or save the selected profile photo.", error);
    showToast("Could not load photo. Choose another image.");
  } finally {
    photoInput.value = "";
  }
});
document.addEventListener("click", event => {
  if (event.target.closest("#drawer-layer")) return;
  const target = event.target.closest("#screen [data-action], #screen [data-open], #screen [data-meal]");
  if (target && screen.contains(target)) handleAction(event);
});
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) refreshDashboardBadges();
});

screen.scrollTop = 0;
renderDashboard();
renderNav();
