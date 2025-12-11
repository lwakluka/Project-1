// Accordion behaviour: single-open mode, icon swap, red when open, smooth height
(function () {
  const accordion = document.getElementById("accordion");
  const items = accordion.querySelectorAll("section");

  function closePanel(panel, btn) {
    const content = panel.querySelector("[data-accordion-panel]");
    content.style.maxHeight = null;
    content.classList.remove("open");
    btn.setAttribute("aria-expanded", "false");
    // reset icon to chevron and background
    btn.classList.remove("bg-red-600");
    btn.classList.add("bg-gray-900");
    // swap svg to chevron (use innerHTML safer)
    btn.innerHTML = `\n          <svg class="w-5 h-5" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" xmlns=\"http://www.w3.org/2000/svg\">\n            <path d=\"M7 6l5 4-5 4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path>\n          </svg>`;
  }

  function openPanel(panel, btn) {
    const content = panel.querySelector("[data-accordion-panel]");
    content.classList.add("open");
    const height = content.scrollHeight;
    content.style.maxHeight = height + "px";
    btn.setAttribute("aria-expanded", "true");
    // make icon red and swap to X
    btn.classList.remove("bg-gray-900");
    btn.classList.add("bg-red-600");
    btn.innerHTML = `\n          <svg class=\"w-5 h-5 text-white\" viewBox=\"0 0 20 20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" xmlns=\"http://www.w3.org/2000/svg\">\n            <path d=\"M6 6l8 8M14 6l-8 8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path>\n          </svg>`;
  }

  items.forEach((section) => {
    const header = section.querySelector("[data-accordion-header]");
    const btn = section.querySelector("[data-accordion-button]");
    const panel = section.querySelector("[data-accordion-panel]");

    // allow header OR button click to toggle
    function toggle(e) {
      const isOpen = btn.getAttribute("aria-expanded") === "true";
      if (isOpen) {
        closePanel(section, btn);
      } else {
        // close others first (single-open behaviour)
        items.forEach((s) => {
          const b = s.querySelector("[data-accordion-button]");
          if (s !== section) {
            closePanel(s, b);
          }
        });
        openPanel(section, btn);
      }
    }

    header.addEventListener("click", toggle);
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      toggle(e);
    });

    // keyboard accessibility: Enter or Space on header
    header.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggle(e);
      }
    });

    // set initial collapsed state
    closePanel(section, btn);
  });

  // handle window resize to adjust maxHeight for open panel
  window.addEventListener("resize", () => {
    items.forEach((section) => {
      const btn = section.querySelector("[data-accordion-button]");
      const panel = section.querySelector("[data-accordion-panel]");
      if (btn.getAttribute("aria-expanded") === "true") {
        panel.style.maxHeight = panel.scrollHeight + "px";
      }
    });
  });
})();
