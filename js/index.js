
document.addEventListener("DOMContentLoaded", () => {
    const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
    const navbarCollapse = document.querySelector("#mainNav");

    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            navLinks.forEach(item => item.classList.remove("active"));
            link.classList.add("active");

            if (navbarCollapse.classList.contains("show")) {
                bootstrap.Collapse.getOrCreateInstance(navbarCollapse).hide();
            }
        });
    });
        const video = document.getElementById("aboutVideo");
    const playButton = document.getElementById("playVideo");
    const pauseButton = document.getElementById("pauseVideo");
    const overlay = document.getElementById("videoOverlay");
    const videoWrapper = document.querySelector(".about-video");

    if (!video || !playButton) return;

    playButton.addEventListener("click", async () => {
        try {
            await video.play();
            overlay.classList.add("hidden");
            videoWrapper.classList.add("playing");
        } catch (error) {
            console.error("Video playback failed", error);
        }
    });

    pauseButton.addEventListener("click", () => {
        if (video.paused) {
            video.play();
        } else {
            video.pause();
        }
    });

    video.addEventListener("play", () => {
        overlay.classList.add("hidden");
        videoWrapper.classList.add("playing");
        pauseButton.innerHTML = '<i class="fa-solid fa-pause"></i>';
    });

    video.addEventListener("pause", () => {
        overlay.classList.remove("hidden");
        videoWrapper.classList.remove("playing");
        pauseButton.innerHTML = '<i class="fa-solid fa-play"></i>';
    });

    video.addEventListener("ended", () => {
        overlay.classList.remove("hidden");
        videoWrapper.classList.remove("playing");
    });
    const galleryItems = document.querySelectorAll(".gallery-item");
    const galleryModal = document.getElementById("galleryModal");
    const modalImage = document.getElementById("galleryModalImage");
    const modalVideo = document.getElementById("galleryModalVideo");
    const modalVideoSource = modalVideo.querySelector("source");
if (!video || !playButton) return;

video.muted = true;
video.volume = 0;
    const modal = new bootstrap.Modal(galleryModal);

    galleryItems.forEach(item => {
        item.addEventListener("click", () => {
            const type = item.dataset.type;
            const image = item.querySelector("img");

            modalImage.style.display = "none";
            modalVideo.style.display = "none";
            modalVideo.pause();
            modalVideoSource.src = "";

            if (type === "video") {
                modalVideoSource.src = item.dataset.src;
                modalVideo.load();
                modalVideo.style.display = "block";
            } else {
                modalImage.src = image.src;
                modalImage.style.display = "block";
            }

            modal.show();
        });
    });

    galleryModal.addEventListener("hidden.bs.modal", () => {
        modalVideo.pause();
        modalVideo.currentTime = 0;
        modalVideoSource.src = "";
        modalVideo.load();
        modalImage.src = "";
    });
      const contactForm = document.getElementById("contactForm");

    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        const name = document.getElementById("contactName").value.trim();
        const phone = document.getElementById("contactPhone").value.trim();
        const service = document.getElementById("contactService").value;
        const message = document.getElementById("contactMessage").value.trim();

        const whatsappNumber = "966576466981";

        const whatsappMessage = `
مرحباً مؤسسة الجزيرة للزجاج

الاسم: ${name}
رقم الهاتف: ${phone}
الخدمة المطلوبة: ${service}

تفاصيل الاستفسار:
${message}
        `.trim();

        const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

        window.open(whatsappURL, "_blank", "noopener,noreferrer");
    });
        const footerYear = document.getElementById("footerYear");

    if (footerYear) {
        footerYear.textContent = new Date().getFullYear();
    }
});
