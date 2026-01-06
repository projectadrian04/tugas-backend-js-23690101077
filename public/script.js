document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("form");

    form.addEventListener("submit", (event) => {
        const name = form.name.value.trim();
        const message = form.message.value.trim();

        if (name.length < 3) {
            alert("Error: Nama minimal 3 karakter.");
            event.preventDefault();
            return;
        }

        if (message.length < 10) {
            alert("Error: Pesan minimal 10 karakter.");
            event.preventDefault();
            return;
        }
    });
});