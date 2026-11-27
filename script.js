

document.addEventListener("DOMContentLoaded", function () {
  
  const themeButton = document.getElementById("themeToggle");
  if (themeButton) {
    themeButton.addEventListener("click", function () {
      document.body.classList.toggle("dark-mode");
      const isDark = document.body.classList.contains("dark-mode");
      themeButton.textContent = isDark ? "Light mode" : "Dark mode";
    });
  }

  
  const searchBox = document.getElementById("destinationSearch");
  const categoryFilter = document.getElementById("categoryFilter");
  const destinationItems = document.querySelectorAll(".destination-item");
  const resultCount = document.getElementById("resultCount");

  function filterDestinations() {
    if (!searchBox || !categoryFilter) return;
    const searchTerm = searchBox.value.toLowerCase().trim();
    const chosenCategory = categoryFilter.value;
    let visibleCount = 0;

    destinationItems.forEach(function (item) {
      const name = item.dataset.name.toLowerCase();
      const categories = item.dataset.category.toLowerCase();
      const matchesSearch = name.includes(searchTerm);
      const matchesCategory = chosenCategory === "all" || categories.includes(chosenCategory);
      const shouldShow = matchesSearch && matchesCategory;
      item.classList.toggle("d-none", !shouldShow);
      if (shouldShow) visibleCount++;
    });

    if (resultCount) {
      resultCount.textContent = visibleCount + (visibleCount === 1 ? " destination idea found." : " destination ideas found.");
    }
  }
  if (searchBox) searchBox.addEventListener("input", filterDestinations);
  if (categoryFilter) categoryFilter.addEventListener("change", filterDestinations);

  
  const detailButtons = document.querySelectorAll(".detail-button");
  const destinationModalElement = document.getElementById("destinationModal");
  if (destinationModalElement && window.bootstrap) {
    const destinationModal = new bootstrap.Modal(destinationModalElement);
    detailButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        document.getElementById("destinationModalLabel").textContent = button.dataset.place;
        document.getElementById("destinationModalBody").textContent = button.dataset.info;
        destinationModal.show();
      });
    });
  }

  
  const tripType = document.getElementById("tripType");
  const peopleCount = document.getElementById("peopleCount");
  const dayCount = document.getElementById("dayCount");
  const estimateTotal = document.getElementById("estimateTotal");

  function updateEstimate() {
    if (!tripType || !peopleCount || !dayCount || !estimateTotal) return;
    const rate = Number(tripType.value);
    const people = Math.max(1, Math.min(30, Number(peopleCount.value) || 1));
    const days = Math.max(1, Math.min(30, Number(dayCount.value) || 1));
    peopleCount.value = people;
    dayCount.value = days;
    estimateTotal.textContent = "M" + (rate * people * days).toLocaleString("en-US");
  }
  [tripType, peopleCount, dayCount].forEach(function (control) {
    if (control) control.addEventListener("input", updateEstimate);
  });
  updateEstimate();

  
  const galleryButtons = document.querySelectorAll(".gallery-tile");
  const galleryModalElement = document.getElementById("galleryModal");
  if (galleryButtons.length && galleryModalElement && window.bootstrap) {
    const galleryModal = new bootstrap.Modal(galleryModalElement);
    const galleryImages = Array.from(galleryButtons).map(function (button) {
      const image = button.querySelector("img");
      return { src: image.src, alt: image.alt, caption: button.querySelector("span").textContent };
    });
    let currentImage = 0;
    const previewImage = document.getElementById("previewImage");
    const previewCaption = document.getElementById("previewCaption");
    const imageCounter = document.getElementById("imageCounter");

    function showImage(index) {
      currentImage = (index + galleryImages.length) % galleryImages.length;
      const selected = galleryImages[currentImage];
      previewImage.src = selected.src;
      previewImage.alt = selected.alt;
      previewCaption.textContent = selected.caption;
      imageCounter.textContent = "Image " + (currentImage + 1) + " of " + galleryImages.length;
    }
    galleryButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        showImage(Number(button.dataset.index));
        galleryModal.show();
      });
    });
    document.getElementById("previousImage").addEventListener("click", function () {
      showImage(currentImage - 1);
    });
    document.getElementById("nextImage").addEventListener("click", function () {
      showImage(currentImage + 1);
    });
    document.addEventListener("keydown", function (event) {
      if (galleryModalElement.classList.contains("show")) {
        if (event.key === "ArrowLeft") showImage(currentImage - 1);
        if (event.key === "ArrowRight") showImage(currentImage + 1);
      }
    });
  }

  
  const bookingForm = document.getElementById("bookingForm");
  if (bookingForm) {
    const dateInput = document.getElementById("travelDate");
    if (dateInput) {
      const today = new Date();
      const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split("T")[0];
      dateInput.min = localToday;
    }

    bookingForm.addEventListener("submit", function (event) {
      event.preventDefault();
      event.stopPropagation();

      const phone = document.getElementById("phone");
      const phonePattern = /^[0-9+() -]{7,20}$/;
      phone.setCustomValidity(phonePattern.test(phone.value.trim()) ? "" : "Enter a valid phone number.");

      if (!bookingForm.checkValidity()) {
        bookingForm.classList.add("was-validated");
        const alertBox = document.getElementById("formAlert");
        alertBox.className = "alert alert-danger";
        alertBox.textContent = "Please check the highlighted fields and correct them before sending your request.";
        alertBox.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }

      const name = document.getElementById("fullName").value.trim();
      const place = document.getElementById("destination").value;
      const alertBox = document.getElementById("formAlert");
      alertBox.className = "alert alert-success";
      alertBox.textContent = "Thank you, " + name + ". Your sample booking request for " + place + " has been checked successfully. This demonstration does not send the form to a real office.";
      bookingForm.classList.remove("was-validated");
      alertBox.scrollIntoView({ behavior: "smooth", block: "center" });
    });

    bookingForm.addEventListener("reset", function () {
      bookingForm.classList.remove("was-validated");
      const alertBox = document.getElementById("formAlert");
      alertBox.className = "alert d-none";
      alertBox.textContent = "";
    });
  }
});
