/* 88 Price Estimator — appended to the bottom of <main> on every page */
(() => {
  'use strict';

  function build() {
    const main = document.getElementById('main');
    if (!main || document.getElementById('est88')) return !!document.getElementById('est88');

    const section = document.createElement('section');
    section.className = 'est88';
    section.id = 'est88';
    section.innerHTML = `
<div class="est-container">
  <h2>Price Estimator</h2>
  <p class="est-intro">
    Estimate your project cost and see an example of what your
    finished garage door or window could look like.
  </p>

  <section class="est-estimator">

    <div class="est-tabs">
      <button type="button" class="active" data-est-tab="est-garage">Garage Doors</button>
      <button type="button" data-est-tab="est-window">Window Frames</button>
    </div>

    <!-- GARAGE ESTIMATOR -->
    <div id="est-garage" class="est-panel active">
      <h3>Garage Door Estimate</h3>

      <label for="garageService">What do you need?</label>
      <select id="garageService">
        <option value="repair">Garage door repair</option>
        <option value="panel">Garage door panel repair</option>
        <option value="replacement">Full garage door replacement</option>
      </select>

      <div id="severityField">
        <label for="severity">How severe is the damage?</label>
        <select id="severity">
          <option value="100,200">Minor damage ($100–$200)</option>
          <option value="200,350">Moderate damage ($200–$350)</option>
          <option value="350,500">Major damage ($350–$500)</option>
        </select>
      </div>

      <label for="garageStyle">Garage door style</label>
      <select id="garageStyle">
        <option>Traditional</option>
        <option>Modern</option>
        <option>Carriage House</option>
        <option>Contemporary Glass</option>
      </select>

      <label for="garageSize">Garage door size</label>
      <select id="garageSize">
        <option>Single</option>
        <option>Double</option>
        <option>Custom</option>
      </select>

      <label for="garageQuantity">Number of garage doors</label>
      <input id="garageQuantity" type="number" min="1" max="10" value="1">

      <button type="button" class="est-calculate" data-est-calc="garage">Calculate Estimate</button>

      <div id="garageResult" class="est-result"></div>
    </div>

    <!-- WINDOW ESTIMATOR -->
    <div id="est-window" class="est-panel">
      <h3>Window Frame Estimate</h3>

      <label for="windowService">What do you need?</label>
      <select id="windowService">
        <option value="500">Window frame repair — $500</option>
        <option value="1500">Window frame replacement — $1,500</option>
      </select>

      <label for="windowStyle">Window style</label>
      <select id="windowStyle">
        <option>Single-hung</option>
        <option>Double-hung</option>
        <option>Casement</option>
        <option>Sliding</option>
        <option>Picture Window</option>
        <option>Bay / Bow</option>
      </select>

      <label for="windowMaterial">Frame material</label>
      <select id="windowMaterial">
        <option>Vinyl</option>
        <option>Aluminum</option>
        <option>Fibreglass</option>
        <option>Wood</option>
      </select>

      <label for="windowWidth">Width (inches)</label>
      <input id="windowWidth" type="number" min="1" max="120" value="36">

      <label for="windowHeight">Height (inches)</label>
      <input id="windowHeight" type="number" min="1" max="120" value="48">

      <label for="windowQuantity">Number of windows</label>
      <input id="windowQuantity" type="number" min="1" max="30" value="1">

      <button type="button" class="est-calculate" data-est-calc="window">Calculate Estimate</button>

      <div id="windowResult" class="est-result"></div>
    </div>

  </section>

  <p class="est-note">
    Estimates are preliminary. Final prices depend on an inspection
    and the actual materials and work required. Preview photos are
    examples, not guaranteed representations of the finished project.
  </p>
</div>`;
    main.appendChild(section);
    init(section);
    return true;
  }

  function init(root) {
    const $ = id => root.querySelector('#' + id);

    function showTab(id, button) {
      root.querySelectorAll('.est-panel').forEach(p => p.classList.remove('active'));
      root.querySelectorAll('.est-tabs button').forEach(b => b.classList.remove('active'));
      $(id).classList.add('active');
      button.classList.add('active');
    }

    root.querySelectorAll('[data-est-tab]').forEach(btn =>
      btn.addEventListener('click', () => showTab(btn.dataset.estTab, btn))
    );

    const garageService = $('garageService');

    garageService.addEventListener('change', function () {
      $('severityField').style.display = this.value === 'repair' ? 'block' : 'none';
    });

    function getQuantity(id, max) {
      const quantity = Number($(id).value);

      if (!Number.isInteger(quantity) || quantity < 1 || quantity > max) {
        alert('Please enter a valid quantity.');
        return null;
      }

      return quantity;
    }

    function money(amount) {
      return new Intl.NumberFormat('en-CA', {
        style: 'currency',
        currency: 'CAD',
        maximumFractionDigits: 0
      }).format(amount);
    }

    /* GARAGE PREVIEW PHOTOS */
    const garagePhotos = {
      repair: {
        image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=1200",
        caption: "Example of a completed garage repair."
      },
      panel: {
        image: "https://images.unsplash.com/photo-1599809275671-b5942cabc7a2?w=1200",
        caption: "Example of a finished garage door panel."
      },
      replacement: {
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200",
        caption: "Example of a completed exterior with a new garage door."
      }
    };

    /* WINDOW PREVIEW PHOTOS */
    const windowPhotos = {
      repair: {
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",
        caption: "Example of a finished window and restored frame."
      },
      replacement: {
        image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200",
        caption: "Example of a new finished window installation."
      }
    };

    function previewHTML(photo, alt) {
      return `
        <div class="est-preview">
          <h3>Finished Product Preview</h3>
          <img
            src="${photo.image}"
            alt="${alt}"
            loading="lazy"
            onerror="this.style.display='none';this.nextElementSibling.style.display='block';"
          >
          <p class="est-preview-caption">${photo.caption}</p>
          <p class="est-preview-caption" style="display:none">
            Preview photo could not load. Please try again later.
          </p>
        </div>
      `;
    }

    function estimateGarage() {
      const service = garageService.value;
      const quantity = getQuantity('garageQuantity', 10);
      if (quantity === null) return;

      let low, high, description, photoKey;

      if (service === 'repair') {
        [low, high] = $('severity').value.split(',').map(Number);
        description = 'Garage door repair';
        photoKey = 'repair';
      } else if (service === 'panel') {
        low = high = 800;
        description = 'Garage door panel repair';
        photoKey = 'panel';
      } else {
        low = high = 1500;
        description = 'Full garage door replacement';
        photoKey = 'replacement';
      }

      low *= quantity;
      high *= quantity;

      const style = $('garageStyle').value;
      const size = $('garageSize').value;

      const price = low === high
        ? money(low)
        : money(low) + ' – ' + money(high);

      const photo = garagePhotos[photoKey];

      const result = $('garageResult');
      result.style.display = 'block';

      result.innerHTML = `
        <h3>Your Garage Door Estimate</h3>
        <div class="est-price">${price}</div>
        <p>
          <strong>Service:</strong> ${description}<br>
          <strong>Style:</strong> ${style}<br>
          <strong>Size:</strong> ${size}<br>
          <strong>Quantity:</strong> ${quantity}
        </p>

        ${previewHTML(photo, 'Finished garage door example')}

        <p>Want a more accurate quote? Contact our assistant.</p>
        <a class="est-contact"
           href="mailto:YOUR-EMAIL-HERE?subject=Garage%20Door%20Estimate">
           Contact an Assistant
        </a>
      `;

      result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function estimateWindow() {
      const quantity = getQuantity('windowQuantity', 30);
      if (quantity === null) return;

      const width = Number($('windowWidth').value);
      const height = Number($('windowHeight').value);

      if (!Number.isFinite(width) || !Number.isFinite(height) ||
          width < 1 || width > 120 || height < 1 || height > 120) {
        alert('Enter a width and height between 1 and 120 inches.');
        return;
      }

      const price = Number($('windowService').value);
      const total = price * quantity;
      const style = $('windowStyle').value;
      const material = $('windowMaterial').value;

      const photoKey = price === 500 ? 'repair' : 'replacement';
      const photo = windowPhotos[photoKey];

      const result = $('windowResult');
      result.style.display = 'block';

      result.innerHTML = `
        <h3>Your Window Estimate</h3>
        <div class="est-price">${money(total)}</div>
        <p>
          <strong>Service:</strong> ${price === 500 ? 'Window frame repair' : 'Window frame replacement'}<br>
          <strong>Style:</strong> ${style}<br>
          <strong>Material:</strong> ${material}<br>
          <strong>Dimensions:</strong> ${width}" × ${height}"<br>
          <strong>Quantity:</strong> ${quantity}
        </p>

        ${previewHTML(photo, 'Finished window frame example')}

        <p>Want a more accurate quote? Contact our assistant.</p>
        <a class="est-contact"
           href="mailto:YOUR-EMAIL-HERE?subject=Window%20Estimate">
           Contact an Assistant
        </a>
      `;

      result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    root.querySelectorAll('[data-est-calc]').forEach(btn =>
      btn.addEventListener('click', () =>
        btn.dataset.estCalc === 'garage' ? estimateGarage() : estimateWindow()
      )
    );
  }

  // app.js renders <main> synchronously; retry briefly just in case.
  if (!build()) {
    let tries = 0;
    const t = setInterval(() => { if (build() || ++tries > 40) clearInterval(t); }, 100);
  }
})();
