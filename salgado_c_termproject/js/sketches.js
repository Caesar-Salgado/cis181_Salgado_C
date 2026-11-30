function changeSlide(button, direction) {
      // 1. Find the specific slideshow wrapper that was clicked
      const wrapper = button.closest('[data-slideshow]');
      const slides = wrapper.querySelectorAll('.slide');
      const footnote = wrapper.querySelector('.painting-footnotes');

      // 2. Find which slide is currently active inside this wrapper
      let currentIndex = Array.from(slides).findIndex(slide =>
        slide.classList.contains('active')
      );

      // 3. Remove 'active' from the current slide
      slides[currentIndex].classList.remove('active');

      // 4. Calculate the next index (looping around at the ends)
      currentIndex = (currentIndex + direction + slides.length) % slides.length;

      // 5. Activate the new slide
      const nextSlide = slides[currentIndex];
      nextSlide.classList.add('active');

      // 6. Update the footnote text using the image's data-caption (or alt text)
      if (footnote && nextSlide.dataset.caption) {
        footnote.textContent = nextSlide.dataset.caption;
      }
    }