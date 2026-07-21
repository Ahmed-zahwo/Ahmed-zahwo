var themeBtn = document.getElementById("theme-toggle-button");
if (localStorage.getItem("theme") == "dark") {
  document.documentElement.classList.add("dark");
} else {
  document.documentElement.classList.remove("dark");
}
themeBtn.addEventListener("click", function () {
  document.documentElement.classList.toggle("dark");
  if (document.documentElement.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});
var scrollBtn = document.getElementById("scroll-to-top");
window.addEventListener("scroll", function () {
  if (window.scrollY >= 300) {
    scrollBtn.classList.remove("opacity-0");
    scrollBtn.classList.remove("invisible");
  } else {
    scrollBtn.classList.add("opacity-0");
    scrollBtn.classList.add("invisible");
  }
});
scrollBtn.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
var navLinks = document.querySelectorAll(".nav-links a");
var sections = document.querySelectorAll("section");
window.addEventListener("scroll", function () {
  for (var i = 0; i < sections.length; i++) {
    var sectionTop = sections[i].offsetTop;
    var sectionHeight = sections[i].offsetHeight;
    if (
      window.scrollY >= sectionTop &&
      window.scrollY < sectionTop + sectionHeight
    ) {
      var sectionId = sections[i].getAttribute("id");
      for (var j = 0; j < navLinks.length; j++) {
        navLinks[j].classList.remove("active-link");
        var linkHref = navLinks[j].getAttribute("href");
        if (linkHref == "#" + sectionId) {
          navLinks[j].classList.add("active-link");
        }
      }
    }
  }
});
var filterBtns = document.querySelectorAll(".portfolio-filter");
var portfolioItems = document.querySelectorAll(".portfolio-item");
filterBtns[0].classList.add("active");
for (var i = 0; i < filterBtns.length; i++) {
  filterBtns[i].addEventListener("click", function () {
    for (var j = 0; j < filterBtns.length; j++) {
      filterBtns[j].classList.remove("active");
    }
    this.classList.add("active");
    var filter = this.getAttribute("data-filter");
    for (var j = 0; j < portfolioItems.length; j++) {
      var category = portfolioItems[j].getAttribute("data-category");
      if (filter == "all" || filter == category) {
        portfolioItems[j].style.display = "";
      } else {
        portfolioItems[j].style.display = "none";
      }
    }
  });
}
var carousel = document.getElementById("testimonials-carousel");
var nextBtn = document.getElementById("next-testimonial");
var prevBtn = document.getElementById("prev-testimonial");
var indicators = document.querySelectorAll(".carousel-indicator");
var currentSlide = 0;
var totalSlides = indicators.length;
function showSlide() {
  carousel.style.transform = "translateX(" + currentSlide * 33.333 + "%)";
  for (var i = 0; i < indicators.length; i++) {
    indicators[i].classList.remove("bg-accent");
    indicators[i].classList.add("bg-slate-400");
  }
  indicators[currentSlide].classList.remove("bg-slate-400");
  indicators[currentSlide].classList.add("bg-accent");
}
nextBtn.addEventListener("click", function () {
  currentSlide++;
  if (currentSlide >= totalSlides) {
    currentSlide = 0;
  }
  showSlide();
});
prevBtn.addEventListener("click", function () {
  currentSlide--;
  if (currentSlide < 0) {
    currentSlide = totalSlides - 1;
  }
  showSlide();
});
for (var i = 0; i < indicators.length; i++) {
  indicators[i].addEventListener("click", function () {
    currentSlide = Number(this.getAttribute("data-index"));
    showSlide();
  });
}
showSlide();
var settingsBtn = document.getElementById("settings-toggle");
var settingsSidebar = document.getElementById("settings-sidebar");
var closeSettingsBtn = document.getElementById("close-settings");
settingsBtn.addEventListener("click", function () {
  settingsSidebar.classList.toggle("translate-x-full");
});
closeSettingsBtn.addEventListener("click", function () {
  settingsSidebar.classList.add("translate-x-full");
});
var fontBtns = document.querySelectorAll(".font-option");
for (var i = 0; i < fontBtns.length; i++) {
  fontBtns[i].addEventListener("click", function () {
    var font = this.getAttribute("data-font");
    for (var j = 0; j < fontBtns.length; j++) {
      fontBtns[j].classList.remove("active");
    }
    this.classList.add("active");
    if (font == "alexandria") {
      document.body.style.fontFamily = "Alexandria";
    } else if (font == "tajawal") {
      document.body.style.fontFamily = "Tajawal";
    } else {
      document.body.style.fontFamily = "Cairo";
    }
    localStorage.setItem("font", font);
  });
}
var savedFont = localStorage.getItem("font");
if (savedFont != null) {
  document.body.style.fontFamily = savedFont;
  for (var i = 0; i < fontBtns.length; i++) {
    fontBtns[i].classList.remove("active");
    if (fontBtns[i].getAttribute("data-font") == savedFont) {
      fontBtns[i].classList.add("active");
    }
  }
}
var themes = [
  {
    primary: "#3b82f6",
    secondary: "#2563eb",
    accent: "#06b6d4",
    gradient: "linear-gradient(135deg,#3b82f6,#06b6d4)",
  },
  {
    primary: "#10b981",
    secondary: "#059669",
    accent: "#34d399",
    gradient: "linear-gradient(135deg,#10b981,#059669)",
  },
  {
    primary: "#ec4899",
    secondary: "#f97316",
    accent: "#fb7185",
    gradient: "linear-gradient(135deg,#ec4899,#f97316)",
  },
  {
    primary: "#8b5cf6",
    secondary: "#6366f1",
    accent: "#a78bfa",
    gradient: "linear-gradient(135deg,#8b5cf6,#6366f1)",
  },
  {
    primary: "#f59e0b",
    secondary: "#ea580c",
    accent: "#fbbf24",
    gradient: "linear-gradient(135deg,#f59e0b,#ea580c)",
  },
  {
    primary: "#ef4444",
    secondary: "#dc2626",
    accent: "#f87171",
    gradient: "linear-gradient(135deg,#ef4444,#f43f5e)",
  },
];
var colorsGrid = document.getElementById("theme-colors-grid");
for (var i = 0; i < themes.length; i++) {
  var btn = document.createElement("button");
  btn.className = "theme-color";
  btn.setAttribute("data-index", i);
  btn.style.background = themes[i].gradient;
  btn.innerHTML = '<i class="fa-solid fa-check"></i>';
  colorsGrid.appendChild(btn);
}
var colorBtns = document.querySelectorAll(".theme-color");
for (var i = 0; i < colorBtns.length; i++) {
  colorBtns[i].addEventListener("click", function () {
    var index = this.getAttribute("data-index");
    document.documentElement.style.setProperty(
      "--color-primary",
      themes[index].primary,
    );
    document.documentElement.style.setProperty(
      "--color-secondary",
      themes[index].secondary,
    );
    document.documentElement.style.setProperty(
      "--color-accent",
      themes[index].accent,
    );
    for (var j = 0; j < colorBtns.length; j++) {
      colorBtns[j].classList.remove("active");
    }
    this.classList.add("active");
    localStorage.setItem("colorTheme", index);
  });
}
var savedColor = localStorage.getItem("colorTheme");
if (savedColor != null) {
  document.documentElement.style.setProperty(
    "--color-primary",
    themes[savedColor].primary,
  );
  document.documentElement.style.setProperty(
    "--color-secondary",
    themes[savedColor].secondary,
  );
  document.documentElement.style.setProperty(
    "--color-accent",
    themes[savedColor].accent,
  );
  colorBtns[savedColor].classList.add("active");
}
var selects = document.querySelectorAll(".custom-select-wrapper");
for (var i = 0; i < selects.length; i++) {
  var select = selects[i].querySelector(".custom-select");
  var optionsBox = selects[i].querySelector(".custom-options");
  var options = selects[i].querySelectorAll(".custom-option");
  select.addEventListener("click", function (e) {
    e.stopPropagation();
    var currentOptions = this.parentElement.querySelector(".custom-options");
    var allOptions = document.querySelectorAll(".custom-options");
    for (var j = 0; j < allOptions.length; j++) {
      if (allOptions[j] != currentOptions) {
        allOptions[j].classList.add("hidden");
      }
    }
    currentOptions.classList.toggle("hidden");
  });
  for (var j = 0; j < options.length; j++) {
    options[j].addEventListener("click", function () {
      var wrapper = this.closest(".custom-select-wrapper");
      wrapper.querySelector(".selected-text").innerHTML = this.innerHTML;
      wrapper.querySelector(".custom-options").classList.add("hidden");
    });
  }
}
document.addEventListener("click", function () {
  var allOptions = document.querySelectorAll(".custom-options");
  for (var i = 0; i < allOptions.length; i++) {
    allOptions[i].classList.add("hidden");
  }
});
var contactForm = document.getElementById("contact-form");
var fullName = document.getElementById("full-name");
var email = document.getElementById("email");
var phone = document.getElementById("phone");
var projectDetails = document.getElementById("project-details");
var nameRegex = /^[A-Za-z\u0600-\u06FF ]{3,30}$/;
var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
var phoneRegex = /^(\+2|2)?01[0125][0-9]{8}$/;
var detailsRegex = /^.{10,}$/;
function validate(regex, element) {
  if (regex.test(element.value) == true) {
    element.classList.add("is-valid");
    element.classList.remove("is-invalid");
    return true;
  } else {
    element.classList.add("is-invalid");
    element.classList.remove("is-valid");
    return false;
  }
}
fullName.addEventListener("input", function () {
  validate(nameRegex, fullName);
});
email.addEventListener("input", function () {
  validate(emailRegex, email);
});
phone.addEventListener("input", function () {
  validate(phoneRegex, phone);
});
projectDetails.addEventListener("input", function () {
  validate(detailsRegex, projectDetails);
});
contactForm.addEventListener("submit", function (e) {
  e.preventDefault();
  var isNameValid = validate(nameRegex, fullName);
  var isEmailValid = validate(emailRegex, email);
  var isPhoneValid = validate(phoneRegex, phone);
  var isDetailsValid = validate(detailsRegex, projectDetails);
  if (isNameValid && isEmailValid && isPhoneValid && isDetailsValid) {
    alert("تم إرسال الرسالة بنجاح");
    contactForm.reset();
    fullName.classList.remove("is-valid");
    email.classList.remove("is-valid");
    phone.classList.remove("is-valid");
    projectDetails.classList.remove("is-valid");
  }
});
