// Navbar shrink function
window.addEventListener("DOMContentLoaded", () => {
  const navbarShrink = () => {
    const navbarCollapsible = document.body.querySelector("#mainNav");
    if (!navbarCollapsible) return;
    if (window.scrollY === 0) {
      navbarCollapsible.classList.remove("navbar-shrink");
    } else {
      navbarCollapsible.classList.add("navbar-shrink");
    }
  };

  navbarShrink();
  document.addEventListener("scroll", navbarShrink);

  // Collapse responsive navbar when nav link is clicked
  const navbarToggler = document.body.querySelector(".navbar-toggler");
  const responsiveNavItems = [].slice.call(document.querySelectorAll("#navbarResponsive .nav-link:not(.dropdown-toggle), #navbarResponsive .dropdown-item"));
  responsiveNavItems.forEach((item) => {
    item.addEventListener("click", () => {
      if (window.getComputedStyle(navbarToggler).display !== "none") {
        navbarToggler.click();
      }
    });
  });

  // =========================================================================
  // KONEKSI GOOGLE SHEETS (GANTI URL DENGAN URL WEB APP APPS SCRIPT ANDA)
  // =========================================================================
  const scriptURL = "https://script.google.com/macros/s/AKfycbx2jFgZLh2n1AnxsozyBKGuaNTTJmmf5XDQlZLXQHqYsDRcZ1zvH08xpfv4kjBJT9wm/exec";

  const handleFormSubmit = (formId, formType, btnSendSelector, btnLoadSelector, successMsg) => {
    const form = document.getElementById(formId);
    if (!form) return;

    const btnKirim = form.querySelector(btnSendSelector);
    const btnLoading = form.querySelector(btnLoadSelector);

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      btnLoading.classList.remove("d-none");
      btnKirim.classList.add("d-none");

      const formData = new FormData(form);
      formData.append("form_type", formType);

      fetch(scriptURL, { method: "POST", mode: "no-cors", body: formData })
        .then((response) => {
          btnLoading.classList.add("d-none");
          btnKirim.classList.remove("d-none");
          alert(successMsg);
          form.reset();
        })
        .catch((error) => {
          console.error("Error!", error.message);
          btnLoading.classList.add("d-none");
          btnKirim.classList.remove("d-none");
          alert("Gagal mengirim data. Pastikan koneksi internet stabil dan URL Apps Script benar.");
        });
    });
  };

  handleFormSubmit("formPemesananAcara", "acara", ".btn-kirim-acara", ".btn-loading-acara", "Terima kasih! Data Pemesanan Acara Anda berhasil dikirim dan tercatat.");

  handleFormSubmit("formPemesananOnline", "online", ".btn-kirim-online", ".btn-loading-online", "Terima kasih! Pesanan Online Anda berhasil dikirim. Kami akan segera menghubungi Anda via WhatsApp.");
});
