// Navbar shrink function
window.addEventListener('DOMContentLoaded', () => {
    const navbarShrink = () => {
        const navbarCollapsible = document.body.querySelector('#mainNav');
        if (!navbarCollapsible) return;
        if (window.scrollY === 0) {
            navbarCollapsible.classList.remove('navbar-shrink');
        } else {
            navbarCollapsible.classList.add('navbar-shrink');
        }
    };

    navbarShrink();
    document.addEventListener('scroll', navbarShrink);

    // Collapse responsive navbar when nav link is clicked
    const navbarToggler = document.body.querySelector('.navbar-toggler');
    const responsiveNavItems = [].slice.call(
        document.querySelectorAll('#navbarResponsive .nav-link:not(.dropdown-toggle), #navbarResponsive .dropdown-item')
    );
    responsiveNavItems.forEach(item => {
        item.addEventListener('click', () => {
            if (window.getComputedStyle(navbarToggler).display !== 'none') {
                navbarToggler.click();
            }
        });
    });

    // =========================================================================
    // KONEKSI GOOGLE SHEETS (GANTI URL DENGAN URL WEB APP APPS SCRIPT ANDA)
    // =========================================================================
    const scriptURL = 'GANTI_DENGAN_URL_WEB_APP_APPS_SCRIPT_ANDA';

    const handleFormSubmit = (formId, formType, btnSendSelector, btnLoadSelector, successMsg) => {
        const form = document.getElementById(formId);
        if (!form) return;

        const btnKirim = form.querySelector(btnSendSelector);
        const btnLoading = form.querySelector(btnLoadSelector);

        form.addEventListener('submit', e => {
            e.preventDefault();

            if (scriptURL === 'GANTI_DENGAN_URL_WEB_APP_APPS_SCRIPT_ANDA') {
                alert('Perhatian: URL Google Apps Script belum diatur di file scripts.js! Silakan ikuti panduan di Laprak untuk menghubungkan ke Google Sheets.');
                return;
            }

            btnLoading.classList.remove('d-none');
            btnKirim.classList.add('d-none');

            const formData = new FormData(form);
            formData.append('form_type', formType);

            fetch(scriptURL, { method: 'POST', body: formData })
                .then(response => {
                    btnLoading.classList.add('d-none');
                    btnKirim.classList.remove('d-none');
                    alert(successMsg);
                    form.reset();
                })
                .catch(error => {
                    console.error('Error!', error.message);
                    btnLoading.classList.add('d-none');
                    btnKirim.classList.remove('d-none');
                    alert('Gagal mengirim data. Pastikan koneksi internet stabil dan URL Apps Script benar.');
                });
        });
    };

    handleFormSubmit(
        'formPemesananAcara',
        'acara',
        '.btn-kirim-acara',
        '.btn-loading-acara',
        'Terima kasih! Data Pemesanan Acara Anda berhasil dikirim dan tercatat.'
    );

    handleFormSubmit(
        'formPemesananOnline',
        'online',
        '.btn-kirim-online',
        '.btn-loading-online',
        'Terima kasih! Pesanan Online Anda berhasil dikirim. Kami akan segera menghubungi Anda via WhatsApp.'
    );
});
