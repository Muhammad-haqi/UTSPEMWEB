
document.addEventListener('DOMContentLoaded', () => {
  
  const sections = document.querySelectorAll("section");
  const revealOnScroll = () => {
    const triggerBottom = window.innerHeight * 0.85;
    sections.forEach((section) => {
      const sectionTop = section.getBoundingClientRect().top;
      if (sectionTop < triggerBottom) {
        section.classList.add("show");
      } else {
        section.classList.remove("show");
      }
    });
  };
  
  revealOnScroll();
  window.addEventListener("scroll", revealOnScroll);

  
  let toggleButton = document.getElementById('darkModeToggle');
  const navEl = document.querySelector('nav');

  if (!toggleButton) {
    
    toggleButton = document.createElement('button');
    toggleButton.id = 'darkModeToggle';
    toggleButton.type = 'button';
    toggleButton.textContent = '🌙 Dark Mode';
    
    toggleButton.style.cursor = 'pointer';
    toggleButton.style.marginLeft = '12px';
    toggleButton.style.padding = '6px 10px';
    toggleButton.style.borderRadius = '8px';
    toggleButton.style.border = 'none';
    toggleButton.style.background = 'rgba(255,255,255,0.08)';
    toggleButton.style.color = '#fff';
    if (navEl) {
      navEl.appendChild(toggleButton);
    } else {
     
      document.body.appendChild(toggleButton);
    }
    console.info('Dark mode toggle was not found — a button was created automatically.');
  }

  const body = document.body;

 
  const saved = localStorage.getItem('darkMode');
  if (saved === 'enabled') {
    body.classList.add('dark-mode');
    toggleButton.textContent = '☀️ Light Mode';
  } else {
  
    toggleButton.textContent = body.classList.contains('dark-mode') ? '☀️ Light Mode' : '🌙 Dark Mode';
  }

 
  if (toggleButton) {
    toggleButton.addEventListener('click', () => {
      body.classList.toggle('dark-mode');

      if (body.classList.contains('dark-mode')) {
        localStorage.setItem('darkMode', 'enabled');
        toggleButton.textContent = '☀️ Light Mode';
      } else {
        localStorage.setItem('darkMode', 'disabled');
        toggleButton.textContent = '🌙 Dark Mode';
      }

      
      body.style.transition = 'background-color 300ms ease, color 300ms ease';
      setTimeout(() => { body.style.transition = ''; }, 350);
    });
  } else {
    console.warn('Dark mode toggle button not available. Dark mode functionality disabled.');
  }
});
