// Inisialisasi Animasi
AOS.init({
    duration: 1200,
    once: true
});

// Fungsi Scroll Mulus
function bukaUndangan() {
    const target = document.getElementById('mempelai');
    target.scrollIntoView({ behavior: 'smooth' });
}

// Handler Form Buku Tamu
const form = document.getElementById('formTamu');
if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const nama = document.getElementById('namaTamu').value;
        alert('Terima kasih ' + nama + ' atas ucapan dan doanya!');
        form.reset();
    });
}