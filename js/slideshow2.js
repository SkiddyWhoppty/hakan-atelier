const slideWrapper = document.querySelector(".slide-wrapper");
const imageList = document.querySelector(".image-list");
const slideButtons = document.querySelectorAll(".slide-button");
const scrollbarThumb = document.querySelector(".scrollbar-thumb");
const scrollbarTrack = document.querySelector(".scrollbar-track");
const sliderScrollbar = document.querySelector(".slider-scrollbar");
const maxScrollLeft = imageList.scrollWidth - imageList.clientWidth;

let isDragging = false;
let startX;
let startScrollLeft;
let isMobile = window.innerWidth <= 768;

const checkMobileDevice = () => {
    isMobile = window.innerWidth <= 768;
    if (isMobile) {
        sliderScrollbar.style.display = "none";
    } else {
        sliderScrollbar.style.display = "flex";
    }
};

const updateScrollThumbPosition = () => {
    const scrollPercentage = imageList.scrollLeft / maxScrollLeft || 0;

    const thumbPosition =
        scrollPercentage *
        (scrollbarTrack.clientWidth - scrollbarThumb.offsetWidth);

    scrollbarThumb.style.transition = "left 0.1s ease";
    scrollbarThumb.style.left = `${thumbPosition}px`;
};

const scrollToImage = (direction) => {
    const itemWidth =
        document.querySelector(".image-item").offsetWidth +
        parseInt(getComputedStyle(imageList).columnGap);

    const currentScroll = imageList.scrollLeft;

    let targetScroll;

    if (direction === "next") {
        targetScroll =
            Math.ceil(currentScroll / itemWidth) * itemWidth + itemWidth;
    } else {
        targetScroll =
            Math.floor(currentScroll / itemWidth) * itemWidth - itemWidth;
    }

    targetScroll = Math.max(0, Math.min(targetScroll, maxScrollLeft));

    imageList.scrollTo({
        left: targetScroll,
        behavior: "smooth",
    });
};

slideButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const direction = button.id === "prev-slide" ? "prev" : "next";

        scrollToImage(direction);
    });
});

scrollbarThumb.addEventListener("mousedown", (e) => {
    isDragging = true;
    startX = e.clientX;
    startScrollLeft = imageList.scrollLeft;
    scrollbarThumb.style.cursor = "grabbing";
    scrollbarThumb.style.transition = "none";
});

const dragging = (e) => {
    if (!isDragging) return;

    e.preventDefault();

    const scrollbarTrackWidth = scrollbarTrack.clientWidth;
    const thumbWidth = scrollbarThumb.offsetWidth;
    const deltaX = e.clientX - startX;
    const percentage = deltaX / (scrollbarTrackWidth - thumbWidth);
    const newScrollLeft = startScrollLeft + percentage * maxScrollLeft;

    imageList.style.scrollBehavior = "auto";
    imageList.scrollLeft = Math.max(0, Math.min(newScrollLeft, maxScrollLeft));
};

const stopDragging = () => {
    if (!isDragging) return;

    isDragging = false;
    scrollbarThumb.style.cursor = "grab";
    imageList.style.scrollBehavior = "smooth";
    scrollbarThumb.style.transition = "left 0.1s ease";
};

document.addEventListener("mousemove", dragging);
document.addEventListener("mouseup", stopDragging);

let touchStartX;
let touchEndX;
let isSwiping = false;

imageList.addEventListener("touchstart", (e) => {
    touchStartX = e.touches[0].clientX;
    isSwiping = true;
    imageList.style.scrollBehavior = "auto";
});

imageList.addEventListener("touchmove", (e) => {
    if (!isSwiping) return;

    const currentX = e.touches[0].clientX;
    const differenceX = touchStartX - currentX;
    imageList.scrollLeft += differenceX / 3;
    touchStartX = currentX;
});

imageList.addEventListener("touchend", (e) => {
    if (!isSwiping) return;

    isSwiping = false;
    touchEndX = e.changedTouches[0].clientX;

    const itemWidth =
        document.querySelector(".image-item").offsetWidth +
        parseInt(getComputedStyle(imageList).columnGap);
    const currentPosition = imageList.scrollLeft;
    const direction = touchStartX > touchEndX ? "next" : "prev";

    imageList.style.scrollBehavior = "smooth";

    const targetPosition =
        direction === "next"
            ? Math.ceil(currentPosition / itemWidth) * itemWidth
            : Math.floor(currentPosition / itemWidth) * itemWidth;

    imageList.scrollTo({
        left: targetPosition,
        behavior: "smooth",
    });
});

scrollbarTrack.addEventListener("click", (e) => {
    if (e.target === scrollbarThumb) return;

    const trackRect = scrollbarTrack.getBoundingClientRect();
    const clickPosition = e.clientX - trackRect.left;
    const trackWidth = trackRect.width;
    const thumbWidth = scrollbarThumb.offsetWidth;

    const percentage = clickPosition / trackWidth;
    const targetScrollLeft = percentage * maxScrollLeft;

    imageList.scrollTo({
        left: targetScrollLeft,
        behavior: "smooth",
    });
});

imageList.addEventListener("scroll", () => {
    updateScrollThumbPosition();
});

const initScrollbarThumb = () => {
    checkMobileDevice();
    const visibleRatio = imageList.clientWidth / imageList.scrollWidth;
    const thumbWidth = Math.max(30, visibleRatio * scrollbarTrack.clientWidth);
    scrollbarThumb.style.width = `${thumbWidth}px`;
    updateScrollThumbPosition();

    const newMaxScrollLeft = imageList.scrollWidth - imageList.clientWidth;
    if (maxScrollLeft !== newMaxScrollLeft) {
        maxScrollLeft = newMaxScrollLeft;
    }
};

imageList.addEventListener("scrollend", () => {
    if (isDragging || isSwiping) return;

    const itemWidth =
        document.querySelector(".image-item").offsetWidth +
        parseInt(getComputedStyle(imageList).columnGap);
    const currentPosition = imageList.scrollLeft;
    const nearestItem = Math.round(currentPosition / itemWidth);

    imageList.scrollTo({
        left: nearestItem * itemWidth,
        behavior: "smooth",
    });
});

window.addEventListener("load", initScrollbarThumb);
window.addEventListener("resize", () => {
    initScrollbarThumb();
});

checkMobileDevice();
