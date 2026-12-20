/* 88 Before & After — inserted as the 2nd section of the home page */
(() => {
  'use strict';

  function build() {
    const app = document.getElementById('app');
    const main = document.getElementById('main');
    if (!app || !main) return false;
    if (app.dataset.page !== 'home') return true;       // home page only
    if (document.getElementById('ba88')) return true;

    const section = document.createElement('section');
    section.className = 'ba88';
    section.id = 'ba88';
    section.innerHTML = `
<div class="ba-container">
  <h2>Before &amp; After Showcase</h2>
  <p class="ba-intro">Drag the gold handle left or right to compare the two photos.</p>

  <div class="ba-comparison">
    <!-- After Image (Bottom Layer) -->
    <div class="ba-img-wrapper">
      <img id="baAfterImg" src="bb.jpg" alt="After">
      <span class="ba-label ba-label-after">After</span>
    </div>

    <!-- Before Image (Top Layer, Clipped) -->
    <div class="ba-img-wrapper ba-img-before" id="baBeforeWrapper">
      <img id="baBeforeImg" src="aa.jpg" alt="Before">
      <span class="ba-label ba-label-before">Before</span>
    </div>

    <!-- Divider & Handle -->
    <div class="ba-line" id="baLine"></div>
    <div class="ba-button" id="baButton">&#8596;</div>

    <!-- Interactive Slider -->
    <input type="range" min="0" max="100" value="50" class="ba-slider" id="baSlider" aria-label="Image comparison slider">
  </div>

  <!-- Quick Photo Selector if images appear blank -->
  <div class="ba-upload-controls">
    <p>Photos looking blank? Make sure <strong>aa.jpg</strong> and <strong>bb.jpg</strong> are in the same folder as this HTML file, or load them directly below:</p>
    <label class="ba-upload-btn">
      Load Before Photo (aa.jpg)
      <input type="file" accept="image/*" id="baBeforeInput">
    </label>
    <label class="ba-upload-btn">
      Load After Photo (bb.jpg)
      <input type="file" accept="image/*" id="baAfterInput">
    </label>
  </div>
</div>`;

    // Second section: place it right after the opening hero, before "The 88 approach".
    const anchor = main.querySelector('.intro-section');
    if (anchor) anchor.before(section);
    else main.appendChild(section);

    const slider = section.querySelector('#baSlider');
    const beforeWrapper = section.querySelector('#baBeforeWrapper');
    const sliderLine = section.querySelector('#baLine');
    const sliderButton = section.querySelector('#baButton');

    slider.addEventListener('input', (e) => {
      const value = e.target.value;
      beforeWrapper.style.clipPath = `inset(0 ${100 - value}% 0 0)`;
      sliderLine.style.left = `${value}%`;
      sliderButton.style.left = `${value}%`;
    });

    function loadLocalImage(inputId, imgId) {
      section.querySelector('#' + inputId).addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
          section.querySelector('#' + imgId).src = URL.createObjectURL(file);
        }
      });
    }

    loadLocalImage('baBeforeInput', 'baBeforeImg');
    loadLocalImage('baAfterInput', 'baAfterImg');
    return true;
  }

  if (!build()) {
    let tries = 0;
    const t = setInterval(() => { if (build() || ++tries > 40) clearInterval(t); }, 100);
  }
})();
