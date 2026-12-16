// Meal Planner: app shell with simple hash routing.
// Data is stored on the device (localStorage) for the prototype.

const VIEWS = {
  today: {
    title: "Today",
    render: () => `
      ${installTip()}
      <section class="card">
        <h2>Macros</h2>
        <p class="muted">Daily calorie, protein, carb and fat tracking arrives in step 2.</p>
      </section>`,
  },
  plan: {
    title: "Plan",
    render: () => `
      <section class="card">
        <h2>This week</h2>
        <p class="muted">Weekly meal planning arrives in step 4.</p>
      </section>`,
  },
  scan: {
    title: "Scan",
    render: () => `
      <section class="card">
        <h2>Barcode scanner</h2>
        <p class="muted">Scan a product to see and log its nutrition. Arrives in step 3.</p>
      </section>`,
  },
  settings: {
    title: "Settings",
    render: () => `
      <section class="card">
        <h2>Targets</h2>
        <p class="muted">Set daily calorie and macro targets here (step 2).</p>
      </section>
      <section class="card">
        <h2>About</h2>
        <p class="muted">Prototype version 0.1. Your data stays on this phone.</p>
      </section>`,
  },
};

function isStandalone() {
  return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
}

function installTip() {
  if (isStandalone()) return "";
  return `
    <section class="card install-tip">
      <h2>Add to Home Screen</h2>
      <p class="muted">In Safari, tap the Share button, then "Add to Home Screen". The app will then open full screen like a normal app.</p>
    </section>`;
}

function route() {
  const key = (location.hash.replace("#", "") || "today");
  const view = VIEWS[key] || VIEWS.today;
  document.getElementById("page-title").textContent = view.title;
  document.getElementById("view").innerHTML = view.render();
  document.querySelectorAll(".tabbar a").forEach((a) => {
    a.classList.toggle("active", a.dataset.tab === (VIEWS[key] ? key : "today"));
  });
}

window.addEventListener("hashchange", route);
route();

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
