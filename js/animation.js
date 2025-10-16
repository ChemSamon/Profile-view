//animation in my name is chem samon
window.addEventListener("scroll", function () {
  const banner = document.getElementById("banner");
  const bannerTop = banner.getBoundingClientRect().top;
  const screenHeight = window.innerHeight;

  if (bannerTop < screenHeight - 100) {
    const elements = banner.querySelectorAll(".animate");
    elements.forEach((el, i) => {
      setTimeout(() => {
        el.classList.add("visible");
      }, i * 200); // Stagger animation by 200ms each
    });
  }
});
//animation nverbar Home(current)// about Services Experience Pages Contact
document.addEventListener("DOMContentLoaded", function () {
  const navItems = document.querySelectorAll(".nav-item");

  navItems.forEach((item, index) => {
    setTimeout(() => {
      item.classList.add("animate-run");
    }, index * 200);

    // Change color to gold on mousedown (hold)
    item.addEventListener("mousedown", () => {
      item.classList.add("gold-hold");
    });

    // Remove color when mouse is released
    item.addEventListener("mouseup", () => {
      item.classList.remove("gold-hold");
    });

    // Also remove when mouse leaves the item while still holding
    item.addEventListener("mouseleave", () => {
      item.classList.remove("gold-hold");
    });
  });
});


document.addEventListener("DOMContentLoaded", () => {
  // const percentages = document.querySelectorAll(".percentage");
  // const bars = document.querySelectorAll(".progress-bar");
  const skillsSection = document.querySelector("#skills");
  
const percentages = document.querySelectorAll(".percentage:not(.no-animate)");
const bars = document.querySelectorAll(".progress-bar:not(.no-animate)");

  let animated = false; // To prevent scroll/click from firing multiple times

  const triggerAnimation = () => {
    // Reset values before animating again
    percentages.forEach((el) => {
      el.textContent = "0%";
    });
    bars.forEach((bar) => {
      bar.style.width = "0";
    });

    // Animate percentage
    percentages.forEach((el) => {
      const target = parseInt(el.getAttribute("data-target"));
      let count = 0;

      const updateCount = () => {
        const speed = 30;
        const increment = Math.ceil(target / 70);

        if (count < target) {
          count += increment;
          if (count > target) count = target;
          el.textContent = count + "%";
          setTimeout(updateCount, speed);
        } else {
          el.textContent = target + "%";
        }
      };

      updateCount();
    });

    // Animate progress bar width
    bars.forEach((bar) => {
      const width = bar.getAttribute("data-width");
      bar.style.width = width;
    });
  };

  // Scroll observer
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !animated) {
          triggerAnimation();
          animated = true; // Only once for scroll
        }
      });
    },
    { threshold: 0.5 }
  );

  observer.observe(document.querySelector("#about"));

  // Click trigger (About menu)
  const aboutLink = document.querySelector('a[href="#about"]');
  if (aboutLink) {
    aboutLink.addEventListener("click", () => {
      setTimeout(() => {
        if (!animated) {
          triggerAnimation();
          animated = true;
        }
      }, 600);
    });
  }

  // Hover trigger (can run multiple times)
  if (skillsSection) {
    skillsSection.addEventListener("mouseenter", () => {
      triggerAnimation(); // Allows re-animation on hover
    });
  }

  // Set initial values
  percentages.forEach((el) => {
    el.textContent = "0%";
  });

  bars.forEach((bar) => {
    bar.style.width = "0";
  });
});


