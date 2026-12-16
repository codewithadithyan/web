(() => {
  const html = document.documentElement;
  const btn = document.getElementById("themeToggle");
  const sun = document.getElementById("sunIcon");
  const moon = document.getElementById("moonIcon");

  function syncIcons(mode) {
    if (!sun || !moon) return;
    if (mode === "dark") {
      moon.classList.remove("hidden");
      sun.classList.add("hidden");
    } else {
      sun.classList.remove("hidden");
      moon.classList.add("hidden");
    }
  }

  function setTheme(mode) {
    if (mode === "dark") {
      html.classList.add("dark");
    } else {
      html.classList.remove("dark");
    }
    syncIcons(mode);
    try {
      localStorage.setItem("theme", mode);
    } catch (_) {}
  }

  let initial = "dark";
  try {
    initial = localStorage.getItem("theme") || "dark";
  } catch (_) {}
  setTheme(initial);

  if (btn) {
    btn.addEventListener("click", () => {
      const next = html.classList.contains("dark") ? "light" : "dark";
      setTheme(next);
    });
  }
})();
