// Array of captions matching the order of your <img> slides
    const footnotes = [
      '"Glen Forest" — Plein Air Oil on Panel, 8" x 10"',
      '"Garden" — Plein Air Oil on Panel, 8" x 10"',
      '"Humboldt Park" — Plein Air Oil on Panel, 8" x 10"',
      '"Old House" — Plein Air Oil on Panel, 8" x 10"',
      '"Old Town" — Plein Air Oil on Panel, 8" x 10"'
    ];

    let currentIndex = 0;
    const slides = document.querySelectorAll('.slide');
    const footnoteBox = document.getElementById('footnote-text');

    function showSlide(index) {
      // Wrap around if index goes out of bounds
      if (index >= slides.length) currentIndex = 0;
      else if (index < 0) currentIndex = slides.length - 1;
      else currentIndex = index;

      // Hide all slides and show only the active one
      slides.forEach(slide => slide.classList.remove('active'));
      slides[currentIndex].classList.add('active');

      // Update the footnote below the image
      footnoteBox.textContent = footnotes[currentIndex];
    }

    function changeSlide(step) {
      showSlide(currentIndex + step);
      resetTimer();
    }

    // Automatically rotate every 4 seconds (4000 milliseconds)
    let slideTimer = setInterval(() => {
      showSlide(currentIndex + 1);
    }, 4000);

    function resetTimer() {
      clearInterval(slideTimer);
      slideTimer = setInterval(() => {
        showSlide(currentIndex + 1);
      }, 4000);
    }