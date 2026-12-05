const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const nama = document.getElementById("nama").value;

        alert("Terima kasih " + nama + ", pesan kamu berhasil diisi!");

        contactForm.reset();
    });
}