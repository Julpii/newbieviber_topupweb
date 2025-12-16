let currentSlide = 0;

function showSlide(index) {
    const $slides = $('.slides');
    const totalSlides = $slides.children().length;
    if (index >= totalSlides) {
        currentSlide = 0;
    } else if (index < 0) {
        currentSlide = totalSlides - 1;
    } else {
        currentSlide = index;
    }
    const slideWidth = $slides.children().first().outerWidth();
    $slides.css('transform', `translateX(${-slideWidth * currentSlide}px)`);
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function prevSlide() {
    showSlide(currentSlide - 1);
}

// Auto slide
setInterval(nextSlide, 3000); // Change slide every 3 seconds

$(window).on('load', () => {
    showSlide(currentSlide);
});