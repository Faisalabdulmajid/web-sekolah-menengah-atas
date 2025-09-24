// JavaScript for SMA Negeri 1 Nusantara Website

document.addEventListener("DOMContentLoaded", function () {
  // Mobile Navigation Menu Toggle
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector(".nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  if (hamburger && navMenu) {
    hamburger.addEventListener("click", function () {
      hamburger.classList.toggle("active");
      navMenu.classList.toggle("active");
    });

    // Close mobile menu when clicking on nav links
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
      });
    });

    // Close mobile menu when clicking outside
    document.addEventListener("click", (e) => {
      if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
      }
    });
  }

  // Header scroll effect
  const header = document.querySelector(".header");
  if (header) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 100) {
        header.style.background = "rgba(255, 255, 255, 0.95)";
        header.style.backdropFilter = "blur(10px)";
      } else {
        header.style.background = "#ffffff";
        header.style.backdropFilter = "none";
      }
    });
  }

  // Hero Slider Functionality
  const slides = document.querySelectorAll(".slide");
  const indicators = document.querySelectorAll(".indicator");
  const prevBtn = document.querySelector(".prev-btn");
  const nextBtn = document.querySelector(".next-btn");

  if (slides.length > 0) {
    let currentSlide = 0;
    const totalSlides = slides.length;

    function showSlide(index) {
      // Remove active class from all slides and indicators
      slides.forEach((slide) => slide.classList.remove("active"));
      indicators.forEach((indicator) => indicator.classList.remove("active"));

      // Add active class to current slide and indicator
      if (slides[index]) slides[index].classList.add("active");
      if (indicators[index]) indicators[index].classList.add("active");
    }

    function nextSlide() {
      currentSlide = (currentSlide + 1) % totalSlides;
      showSlide(currentSlide);
    }

    function prevSlide() {
      currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
      showSlide(currentSlide);
    }

    // Event listeners for navigation buttons
    if (nextBtn) nextBtn.addEventListener("click", nextSlide);
    if (prevBtn) prevBtn.addEventListener("click", prevSlide);

    // Event listeners for indicators
    indicators.forEach((indicator, index) => {
      indicator.addEventListener("click", () => {
        currentSlide = index;
        showSlide(currentSlide);
      });
    });

    // Auto-play slider
    setInterval(nextSlide, 5000); // Change slide every 5 seconds

    // Keyboard navigation
    document.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") prevSlide();
      if (e.key === "ArrowRight") nextSlide();
    });
  }

  // Smooth scrolling for anchor links
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  anchorLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        const headerHeight = document.querySelector(".header").offsetHeight;
        const targetPosition = targetElement.offsetTop - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });
      }
    });
  });

  // Animate on scroll functionality
  function animateOnScroll() {
    const animateElements = document.querySelectorAll(
      ".info-card, .program-card, .news-card, .value-card, .achievement-card, .facility-card"
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    animateElements.forEach((element) => {
      element.style.opacity = "0";
      element.style.transform = "translateY(30px)";
      element.style.transition = "opacity 0.6s ease, transform 0.6s ease";
      observer.observe(element);
    });
  }

  // Initialize animations
  animateOnScroll();

  // Counter animation for statistics
  function animateCounters() {
    const counters = document.querySelectorAll(".stat-item h3");
    const speed = 200; // Animation speed

    counters.forEach((counter) => {
      const updateCount = () => {
        const target = parseInt(counter.textContent.replace(/\D/g, ""));
        const count = parseInt(counter.getAttribute("data-count") || 0);
        const increment = target / speed;

        if (count < target) {
          counter.setAttribute("data-count", Math.ceil(count + increment));
          if (counter.textContent.includes("+")) {
            counter.textContent = Math.ceil(count + increment) + "+";
          } else {
            counter.textContent = Math.ceil(count + increment);
          }
          setTimeout(updateCount, 1);
        } else {
          counter.textContent = counter.textContent.includes("+")
            ? target + "+"
            : target;
        }
      };

      // Trigger animation when element is visible
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !counter.hasAttribute("data-animated")) {
            counter.setAttribute("data-animated", "true");
            counter.setAttribute("data-count", "0");
            updateCount();
          }
        });
      });

      observer.observe(counter);
    });
  }

  // Initialize counter animations
  animateCounters();

  // Form validation and submission (if contact form exists)
  const contactForm = document.querySelector("#contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      // Get form data
      const formData = new FormData(this);
      const name = formData.get("name");
      const email = formData.get("email");
      const message = formData.get("message");

      // Basic validation
      if (!name || !email || !message) {
        showNotification("Mohon lengkapi semua field yang diperlukan", "error");
        return;
      }

      if (!isValidEmail(email)) {
        showNotification("Format email tidak valid", "error");
        return;
      }

      // Simulate form submission
      showNotification("Pesan Anda telah terkirim. Terima kasih!", "success");
      this.reset();
    });
  }

  // Email validation helper
  function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  // Notification system
  function showNotification(message, type = "info") {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll(".notification");
    existingNotifications.forEach((notification) => notification.remove());

    // Create notification element
    const notification = document.createElement("div");
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
            <div class="notification-content">
                <span>${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;

    // Add styles
    notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${
              type === "success"
                ? "#27ae60"
                : type === "error"
                ? "#e74c3c"
                : "#3498db"
            };
            color: white;
            padding: 15px 20px;
            border-radius: 5px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            z-index: 10000;
            max-width: 300px;
            opacity: 0;
            transform: translateX(100%);
            transition: all 0.3s ease;
        `;

    // Add to document
    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
      notification.style.opacity = "1";
      notification.style.transform = "translateX(0)";
    }, 100);

    // Close button functionality
    const closeBtn = notification.querySelector(".notification-close");
    closeBtn.addEventListener("click", () => {
      notification.style.opacity = "0";
      notification.style.transform = "translateX(100%)";
      setTimeout(() => notification.remove(), 300);
    });

    // Auto-remove after 5 seconds
    setTimeout(() => {
      if (notification.parentNode) {
        notification.style.opacity = "0";
        notification.style.transform = "translateX(100%)";
        setTimeout(() => notification.remove(), 300);
      }
    }, 5000);
  }

  // Back to top button
  const backToTopBtn = document.createElement("button");
  backToTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
  backToTopBtn.className = "back-to-top";
  backToTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: var(--primary-color, #2c5aa0);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        font-size: 20px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 1000;
        opacity: 0;
        transform: translateY(100px);
        transition: all 0.3s ease;
    `;

  document.body.appendChild(backToTopBtn);

  // Show/hide back to top button
  window.addEventListener("scroll", () => {
    if (window.scrollY > 500) {
      backToTopBtn.style.opacity = "1";
      backToTopBtn.style.transform = "translateY(0)";
    } else {
      backToTopBtn.style.opacity = "0";
      backToTopBtn.style.transform = "translateY(100px)";
    }
  });

  // Back to top functionality
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });

  // Loading screen (optional)
  const loadingScreen = document.querySelector(".loading-screen");
  if (loadingScreen) {
    window.addEventListener("load", () => {
      loadingScreen.style.opacity = "0";
      setTimeout(() => {
        loadingScreen.style.display = "none";
      }, 500);
    });
  }

  // Search functionality (if search input exists)
  const searchInput = document.querySelector("#search-input");
  const searchResults = document.querySelector("#search-results");

  if (searchInput && searchResults) {
    let searchTimeout;

    searchInput.addEventListener("input", function () {
      clearTimeout(searchTimeout);
      const query = this.value.trim();

      searchTimeout = setTimeout(() => {
        if (query.length > 2) {
          performSearch(query);
        } else {
          searchResults.innerHTML = "";
          searchResults.style.display = "none";
        }
      }, 300);
    });

    function performSearch(query) {
      // Simulate search results (replace with actual search logic)
      const mockResults = [
        {
          title: "Program IPA",
          url: "pages/akademik.html",
          excerpt: "Program Ilmu Pengetahuan Alam...",
        },
        {
          title: "Visi Misi",
          url: "pages/profil.html",
          excerpt: "Visi dan misi sekolah...",
        },
        {
          title: "Kegiatan Olimpiade",
          url: "pages/kegiatan.html",
          excerpt: "Kegiatan olimpiade sains...",
        },
      ];

      const filteredResults = mockResults.filter(
        (item) =>
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.excerpt.toLowerCase().includes(query.toLowerCase())
      );

      displaySearchResults(filteredResults);
    }

    function displaySearchResults(results) {
      if (results.length === 0) {
        searchResults.innerHTML =
          '<div class="no-results">Tidak ada hasil ditemukan</div>';
      } else {
        searchResults.innerHTML = results
          .map(
            (result) => `
                    <div class="search-result-item">
                        <h4><a href="${result.url}">${result.title}</a></h4>
                        <p>${result.excerpt}</p>
                    </div>
                `
          )
          .join("");
      }

      searchResults.style.display = "block";
    }

    // Close search results when clicking outside
    document.addEventListener("click", (e) => {
      if (
        !searchInput.contains(e.target) &&
        !searchResults.contains(e.target)
      ) {
        searchResults.style.display = "none";
      }
    });
  }

  // Image lazy loading
  const images = document.querySelectorAll("img[data-src]");
  if (images.length > 0) {
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute("data-src");
          imageObserver.unobserve(img);
        }
      });
    });

    images.forEach((img) => imageObserver.observe(img));
  }

  // Gallery lightbox functionality
  const galleryItems = document.querySelectorAll(".gallery-item");
  if (galleryItems.length > 0) {
    let currentImageIndex = 0;
    const images = Array.from(galleryItems).map((item) => {
      const img = item.querySelector("img");
      return {
        src: img.src,
        alt: img.alt,
        caption: item.querySelector(".gallery-caption")?.textContent || img.alt,
      };
    });

    function createLightbox() {
      const lightbox = document.createElement("div");
      lightbox.className = "lightbox";
      lightbox.innerHTML = `
                <div class="lightbox-content">
                    <span class="lightbox-close">&times;</span>
                    <button class="lightbox-prev">&#10094;</button>
                    <button class="lightbox-next">&#10095;</button>
                    <img class="lightbox-image" src="" alt="">
                    <div class="lightbox-caption"></div>
                </div>
            `;

      // Add styles
      lightbox.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0,0,0,0.9);
                display: none;
                align-items: center;
                justify-content: center;
                z-index: 10000;
            `;

      document.body.appendChild(lightbox);
      return lightbox;
    }

    const lightbox = createLightbox();
    const lightboxImage = lightbox.querySelector(".lightbox-image");
    const lightboxCaption = lightbox.querySelector(".lightbox-caption");
    const closeBtn = lightbox.querySelector(".lightbox-close");
    const prevBtn = lightbox.querySelector(".lightbox-prev");
    const nextBtn = lightbox.querySelector(".lightbox-next");

    function showLightbox(index) {
      currentImageIndex = index;
      lightboxImage.src = images[index].src;
      lightboxImage.alt = images[index].alt;
      lightboxCaption.textContent = images[index].caption;
      lightbox.style.display = "flex";
      document.body.style.overflow = "hidden";
    }

    function hideLightbox() {
      lightbox.style.display = "none";
      document.body.style.overflow = "auto";
    }

    function showNextImage() {
      currentImageIndex = (currentImageIndex + 1) % images.length;
      showLightbox(currentImageIndex);
    }

    function showPrevImage() {
      currentImageIndex =
        (currentImageIndex - 1 + images.length) % images.length;
      showLightbox(currentImageIndex);
    }

    // Event listeners
    galleryItems.forEach((item, index) => {
      item.addEventListener("click", () => showLightbox(index));
    });

    closeBtn.addEventListener("click", hideLightbox);
    nextBtn.addEventListener("click", showNextImage);
    prevBtn.addEventListener("click", showPrevImage);

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) hideLightbox();
    });

    // Keyboard navigation
    document.addEventListener("keydown", (e) => {
      if (lightbox.style.display === "flex") {
        if (e.key === "Escape") hideLightbox();
        if (e.key === "ArrowLeft") showPrevImage();
        if (e.key === "ArrowRight") showNextImage();
      }
    });
  }

  // Console welcome message
  console.log(`
        🏫 SMA Negeri 5 Berkah Website
        📚 Unggul dalam Prestasi, Mulia dalam Budi Pekerti
        🚀 Website berhasil dimuat dengan sempurna!
        
        Terima kasih telah mengunjungi website kami.
        Untuk informasi lebih lanjut, hubungi:
        📞 (021) 9876-5432
        📧 info@sman5berkah.sch.id
    `);
});

// Service Worker Registration (for PWA capabilities)
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/sw.js")
      .then((registration) => {
        console.log("SW registered: ", registration);
      })
      .catch((registrationError) => {
        console.log("SW registration failed: ", registrationError);
      });
  });
}
