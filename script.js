"use strict";

const galleryButtons = Array.from(document.querySelectorAll(".gallery-item"));
const dialog = document.querySelector("#gallery-dialog");
const dialogImage = document.querySelector("#gallery-image");
const caption = document.querySelector("#gallery-caption");
const previousButton = document.querySelector("#gallery-previous");
const nextButton = document.querySelector("#gallery-next");
const closeButton = document.querySelector("#gallery-close");
const isEnglish = document.documentElement.lang === "en";

if (galleryButtons.length > 0 && dialog instanceof HTMLDialogElement) {
    let activeIndex = 0;

    // Updates the enlarged image and its localized description.
    function showImage(index) {
        activeIndex = (index + galleryButtons.length) % galleryButtons.length;
        const thumbnail = galleryButtons[activeIndex].querySelector("img");

        if (thumbnail instanceof HTMLImageElement) {
            dialogImage.src = thumbnail.src;
            dialogImage.alt = thumbnail.alt;
            caption.textContent = thumbnail.alt;
        }
    }

    galleryButtons.forEach((button, index) => {
        button.addEventListener("click", () => {
            showImage(index);
            dialog.showModal();
        });
    });

    previousButton.addEventListener("click", () => showImage(activeIndex - 1));
    nextButton.addEventListener("click", () => showImage(activeIndex + 1));
    closeButton.addEventListener("click", () => dialog.close());

    dialog.addEventListener("click", (event) => {
        if (event.target === dialog) {
            dialog.close();
        }
    });

    dialog.addEventListener("keydown", (event) => {
        if (event.key === "ArrowLeft") {
            showImage(activeIndex - 1);
        } else if (event.key === "ArrowRight") {
            showImage(activeIndex + 1);
        }
    });
}

const contactForm = document.querySelector("#contact-form");
const contactStatus = document.querySelector("#contact-status");

if (contactForm instanceof HTMLFormElement && contactStatus instanceof HTMLElement) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const formData = new FormData(contactForm);
        const name = String(formData.get("name") ?? "").trim();
        const email = String(formData.get("email") ?? "").trim();
        const phone = String(formData.get("phone") ?? "").trim();
        const topic = String(formData.get("topic") ?? "").trim();
        const message = String(formData.get("message") ?? "").trim();
        const subject = isEnglish ? `Website enquiry: ${topic}` : `Veebilehe päring: ${topic}`;
        const body = [
            isEnglish ? `Name: ${name}` : `Nimi: ${name}`,
            `${isEnglish ? "Email" : "E-post"}: ${email}`,
            `${isEnglish ? "Phone" : "Telefon"}: ${phone || (isEnglish ? "Not provided" : "Ei ole lisatud")}`,
            "",
            isEnglish ? "Message:" : "Sõnum:",
            message,
        ].join("\n");
        const mailto = `mailto:kv@olraido.ee?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        // The form does not send data to a server; it opens an email draft in the user's email app.
        contactStatus.textContent = isEnglish
            ? "An email draft will open in your email app. Review and send it there."
            : "E-posti rakenduses avaneb kirja mustand. Vaata see üle ja saada sealt.";
        window.location.href = mailto;
    });
}
