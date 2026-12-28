document.addEventListener("DOMContentLoaded", function () {
    const slides = document.querySelector(".slides");
    const slideElements = document.querySelectorAll(".slide");
    const totalSlides = slideElements.length;
    const slidesToShow = 3;
    let currentIndex = 0;
    let direction = 1;

    function nextSlide() {
        if (totalSlides <= slidesToShow) return;

        currentIndex += direction;

        if (currentIndex >= totalSlides - slidesToShow || currentIndex <= 0) {
            direction *= -1;
        }

        updateSlidePosition();
    }

    function updateSlidePosition() {
        const translateValue = -currentIndex * (100 / slidesToShow);
        slides.style.transition = "transform 1s ease";
        slides.style.transform = `translateX(${translateValue}%)`;
    }

    let slideInterval = setInterval(nextSlide, 3000);

    document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
            clearInterval(slideInterval);
        } else {
            slideInterval = setInterval(nextSlide, 3000);
        }
    });
});
