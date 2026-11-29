window.initContact = () => {
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  copyEmailBtn?.addEventListener("click", async () => {
    const email = copyEmailBtn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      copyEmailBtn.textContent = "Copied";
      setTimeout(() => {
        copyEmailBtn.textContent = "Copy";
      }, 1800);
    } catch {
      copyEmailBtn.textContent = email;
    }
  });

  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
};
