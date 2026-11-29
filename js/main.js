document.addEventListener("DOMContentLoaded", () => {
  const projects = window.PORTFOLIO_PROJECTS || [];
  window.initTheme?.();
  window.initProjectFilter?.();
  window.initProjectModal?.(projects);
  window.initContact?.();
});
