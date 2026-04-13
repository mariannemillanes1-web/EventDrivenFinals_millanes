/* ============================================================
   ARIANA LUXE TIME — script.js
   ============================================================ */

'use strict'; // Enables strict mode to catch common coding errors

/* ============================================================
   WATCH DATA — Contains all watch details used in the modal popup
   ============================================================ */
const WD = {
  // Each number is a watch ID, storing name, reference, category, description, image, price, and specs
  1:{name:'Imperiale Noir',ref:'Ref. ALT-001',cat:'Classic',
     desc:'The Imperiale Noir is a statement of supreme elegance. Black PVD-coated stainless steel houses a Swiss ETA 2824 movement, with luminescent hands that glow with quiet authority in any light.',
     img:'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=900&q=85',price:'₱ 2,850,000',
     specs:{Case:'42mm Black PVD',Crystal:'Domed Sapphire',Movement:'Swiss ETA 2824-2',Water:'100 metres',Strap:'Alligator Leather',Reserve:'42 hours'}},
  2:{name:'Oceanus Pro',ref:'Ref. ALT-002',cat:'Sport',
     desc:'Engineered for the depths. A ceramic bezel, helium escape valve, and chronograph function combined with a dial readable at 300 metres.',
     img:'https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=900&q=85',price:'₱ 1,950,000',
     specs:{Case:'44mm Brushed Steel',Crystal:'Anti-reflective Sapphire',Movement:'In-house Cal. 3135',Water:'300 metres',Bracelet:'Oyster Steel',Reserve:'48 hours'}},
  3:{name:'Tourbillon Céleste',ref:'Ref. ALT-003 · No. 12/50',cat:'Limited Edition',
     desc:'Only 50 pieces. An 18k rose gold case housing a flying tourbillon, assembled entirely by a single master watchmaker over 14 months.',
     img:'https://images.unsplash.com/photo-1548171915-e79a380a2a4b?w=900&q=85',price:'₱ 18,500,000',
     specs:{Case:'40mm 18k Rose Gold',Crystal:'Glareproof Sapphire',Movement:'Hand-wound Tourbillon',Water:'30 metres',Strap:'Bespoke Crocodile',Reserve:'72 hours'}},
  4:{name:'Diamante Rosa',ref:'Ref. ALT-004',cat:'Ladies',
     desc:'Set with 112 VVS-grade diamonds. The mother-of-pearl dial shifts between pale rose and ivory — a living canvas in an 18k white gold case.',
     img:'https://images.unsplash.com/photo-1594534475808-b18acb51e8e5?w=900&q=85',price:'₱ 9,750,000',
     specs:{Case:'34mm 18k White Gold',Crystal:'Anti-scratch Sapphire',Movement:'Swiss Quartz',Water:'30 metres',Bracelet:'White Gold Mesh',Diamonds:'112 × VVS-grade'}},
  5:{name:'Grand Complication',ref:'Ref. ALT-005',cat:'Classic',
     desc:'Perpetual calendar, moon-phase, and minute repeater in perfect harmony. 628 parts, engineered over five years. No adjustment needed until 2100.',
     img:'https://images.unsplash.com/photo-1626784215021-2e39ccf971cd?w=900&q=85',price:'₱ 12,300,000',
     specs:{Case:'41mm Platinum',Crystal:'Box-cut Sapphire',Movement:'628-part Calibre',Water:'30 metres',Strap:'Crocodile on Gold',Complications:'Calendar · Moon · Repeater'}},
  6:{name:'Veloce Titanium',ref:'Ref. ALT-006',cat:'Sport',
     desc:'56 grams on the wrist. Grade-5 titanium makes it as resilient as it is weightless. Tachymeter scale and chronograph for pure motorsport precision.',
     img:'https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=900&q=85',price:'₱ 3,200,000',
     specs:{Case:'43mm Grade-5 Titanium',Crystal:'Domed Sapphire',Movement:'ETA 7750 Chrono',Water:'100 metres',Strap:'Carbon Rubber',Reserve:'44 hours'}},
  7:{name:'Chronos Noir',ref:'Ref. ALT-007 · No. 5/25',cat:'Limited Edition',
     desc:'Only 25 numbered examples. DLC coating and an onyx dial — this watch absorbs light. In-house movement through a black-tinted sapphire caseback.',
     img:'https://images.unsplash.com/photo-1539874754764-5a96559165b0?w=900&q=85',price:'₱ 22,000,000',
     specs:{Case:'42mm DLC Steel',Crystal:'Black Sapphire',Movement:'In-house ALT-Cal.07',Water:'50 metres',Strap:'Alcantara + DLC',Reserve:'60 hours'}},
  8:{name:'Saphir Éternelle',ref:'Ref. ALT-008',cat:'Ladies',
     desc:'32 Madagascan sapphires surround an 18k yellow-gold case. The guilloché dial is hand-engraved in a radial sunburst — a 19th-century technique kept alive in Geneva.',
     img:'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=900&q=85',price:'₱ 6,480,000',
     specs:{Case:'33mm 18k Yellow Gold',Crystal:'Anti-reflective Sapphire',Movement:'Swiss Quartz',Water:'30 metres',Strap:'Deep-blue Satin',Bezel:'32 Madagascan Sapphires'}}
};

/* ── HELPER FUNCTIONS ── */
// Shortcut for document.getElementById() — gets one element by its ID
const $ = id => document.getElementById(id);

// Shortcut for document.querySelectorAll() — gets all matching elements as an array
const qa = s => [...document.querySelectorAll(s)];

/* ============================================================
   EVENT 6 — PAGE LOAD
   Triggered when the browser finishes loading the entire page
   ============================================================ */

// Hide scrollbar immediately when script loads so user can't scroll during the loader
document.body.style.overflow = 'hidden';

// Listen for the 'load' event — fires when the full page including images is ready
window.addEventListener('load', () => {

  // Start the loader progress bar animation on the next animation frame
  requestAnimationFrame(() => {
    $('ldFill').style.width = '100%'; // Animate the loader bar to full width (100%)
  });

  // After 2.3 seconds, hide the loader and show the page
  setTimeout(() => {
    $('loader').classList.add('out');        // Fade out the loading screen
    document.body.style.overflow = '';       // Re-enable page scrolling
    qa('.rl').forEach(el => el.classList.add('show')); // Animate hero text elements in
  }, 2300); // 2300 milliseconds = 2.3 seconds

  // Initialize all features after the page loads
  initCursor();        // Start custom cursor tracking
  initSidebar();       // Set up sidebar open/close logic
  initNavbar();        // Set up sticky navbar on scroll
  initParallax();      // Set up parallax background effect
  initScrollReveal();  // Set up scroll-triggered element reveals
  initStatCounters();  // Set up animated number counters
  initFilter();        // Set up collection filter buttons
  initFavourites();    // Set up heart/favourites functionality
  initVideo();         // Set up custom video player controls
  initModal();         // Set up quick view modal popup
  initForm();          // Set up contact form validation
  initScrollTop();     // Set up scroll-to-top button
  initKeyboard();      // Set up keyboard shortcut controls
  initWindowResize();  // Set up window resize detection
  initKbPanel();       // Set up keyboard shortcuts panel close button
  initClock();         // Start live Geneva clock in footer
});

/* ============================================================
   EVENT 7 — HOVER EVENT (Custom Cursor)
   Uses mousemove and mouseover to create a custom animated cursor
   ============================================================ */
function initCursor() {
  const dot  = $('cursor');      // The small pink dot that follows the mouse exactly
  const ring = $('cursor-ring'); // The larger ring that follows with a smooth delay

  // Variables to track mouse position (mx, my) and ring position (rx, ry)
  let mx=0, my=0, rx=0, ry=0;

  // Listen for mouse movement anywhere on the page
  document.addEventListener('mousemove', e => {
    mx = e.clientX; // Store current mouse X position
    my = e.clientY; // Store current mouse Y position
    dot.style.left = mx + 'px'; // Move dot to exact mouse X position
    dot.style.top  = my + 'px'; // Move dot to exact mouse Y position
  });

  // Animation loop — smoothly moves the ring toward the mouse position
  (function loop(){
    rx += (mx - rx) * .1; // Move ring 10% closer to mouse X each frame (creates lag effect)
    ry += (my - ry) * .1; // Move ring 10% closer to mouse Y each frame
    ring.style.left = rx + 'px'; // Apply the new ring X position
    ring.style.top  = ry + 'px'; // Apply the new ring Y position
    requestAnimationFrame(loop);  // Repeat on every animation frame (60fps)
  })();

  // CSS selector string — these are all the elements that trigger cursor size change on hover
  const tgt = 'a,button,.w-card,.f-btn,.heart-btn,input,select,textarea,.vc-track,.btn-rem,.sb-a';

  // When hovering over a clickable element, enlarge the cursor ring
  document.addEventListener('mouseover', e => {
    if(e.target.matches(tgt) || e.target.closest(tgt)) document.body.classList.add('ch');
  });

  // When leaving a clickable element, return cursor to normal size
  document.addEventListener('mouseout', e => {
    if(e.target.matches(tgt) || e.target.closest(tgt)) document.body.classList.remove('ch');
  });
}

/* ============================================================
   EVENT 10 — DYNAMIC SIDEBAR NAVIGATION
   Opens and closes the sidebar menu using click events
   ============================================================ */
function initSidebar() {
  const sb  = $('sidebar'); // The sidebar element itself
  const ov  = $('sbOv');    // The dark overlay behind the sidebar
  const ham = $('ham');     // The hamburger menu button
  const sbX = $('sbX');     // The X (close) button inside the sidebar

  // Function to open the sidebar
  const open = () => {
    sb.classList.add('open');          // Slide sidebar into view
    ov.classList.add('on');            // Show the dark overlay
    ham.classList.add('open');         // Animate hamburger into X shape
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
  };

  // Function to close the sidebar
  const close = () => {
    sb.classList.remove('open');       // Slide sidebar back out
    ov.classList.remove('on');         // Hide the dark overlay
    ham.classList.remove('open');      // Animate X back to hamburger shape
    document.body.style.overflow = ''; // Re-enable background scrolling
  };

  // Click the hamburger button — toggle open or close based on current state
  ham.addEventListener('click', () => sb.classList.contains('open') ? close() : open());

  // Click the X button inside sidebar — close the sidebar
  sbX.addEventListener('click', close);

  // Click the dark overlay — close the sidebar
  ov.addEventListener('click', close);

  // Click any sidebar navigation link — close the sidebar automatically
  qa('.sb-a').forEach(a => a.addEventListener('click', close));

  // Expose open/close/isOpen functions globally so keyboard shortcuts can use them
  window._sb = { open, close, isOpen: () => sb.classList.contains('open') };
}

/* ============================================================
   EVENT 4 — SCROLL EVENT (Navbar + Scroll Hint)
   Makes the navbar sticky and hides the scroll arrow when user scrolls
   ============================================================ */
function initNavbar() {
  const nav = $('navbar');  // The navigation bar element at the top
  const sc  = $('heroSc'); // The scroll hint arrow at the bottom of the hero section

  // Listen for scroll events on the window
  window.addEventListener('scroll', () => {
    // If scrolled past 55px, add 'stuck' class to make navbar solid/sticky
    nav.classList.toggle('stuck', window.scrollY > 55);

    // If scrolled past 180px, hide the scroll down arrow
    if(sc) sc.classList.toggle('gone', window.scrollY > 180);
  }, { passive: true }); // passive:true improves scroll performance
}

/* ============================================================
   EVENT 9 — IMAGE PARALLAX EFFECT
   Makes background images move at different speeds on scroll for a 3D depth effect
   ============================================================ */
function initParallax() {
  const hBg = $('heroBg'); // Hero section background image element
  const pBg = $('plBg');   // Atelier/parallax section main background
  const pMd = $('plMid');  // Atelier/parallax section secondary (mid) background

  // Listen to scroll events to update parallax positions
  window.addEventListener('scroll', () => {
    const y = window.scrollY; // Get current vertical scroll position in pixels

    // Move hero background at 38% of scroll speed (slower = depth illusion)
    if(hBg) hBg.style.transform = `translateY(${y * .38}px)`;

    const ps = $('plsec'); // Get the parallax/atelier section element
    if(ps && pBg) {
      // Calculate how far the section has entered the viewport
      const off = (window.innerHeight - ps.getBoundingClientRect().top) * .24;

      // Move the main parallax background at 24% speed
      pBg.style.transform = `translateY(${off}px)`;

      // Move the secondary mid layer at 12% speed (slower = appears farther back)
      if(pMd) pMd.style.transform = `translateY(${off * .5}px)`;
    }
  }, { passive: true }); // passive:true improves scroll performance
}

/* ============================================================
   EVENT 4 — SCROLL EVENT (Scroll Reveal)
   Fades in elements as they enter the viewport while scrolling
   ============================================================ */
function initScrollReveal() {
  // Get all elements with the 'sr' (scroll reveal) class
  const els = qa('.sr');

  // Function to check which elements are visible and show them
  const check = () => {
    const h = window.innerHeight; // Get current height of the browser window
    els.forEach(el => {
      // If the element's top edge is within 70px from the bottom of the screen, show it
      if(el.getBoundingClientRect().top < h - 70) el.classList.add('show');
    });
  };

  // Run the check every time the user scrolls
  window.addEventListener('scroll', check, { passive: true });

  // Also run the check immediately on page load for already-visible elements
  check();
}

/* ============================================================
   EVENT 4 — SCROLL EVENT (Stat Counters)
   Animates numbers counting up when the stats section is scrolled into view
   ============================================================ */
function initStatCounters() {
  const nums = qa('.stat-n'); // Get all stat number elements
  let done = false;           // Flag to ensure counter only runs once

  const run = () => {
    if(done) return; // Stop if counters already ran

    const strip = document.querySelector('.stats-strip'); // The stats section container
    if(!strip) return; // Exit if stats section doesn't exist

    // Check if the stats section is within 80px from the bottom of the screen
    if(strip.getBoundingClientRect().top < window.innerHeight - 80) {
      done = true; // Mark as done so it won't run again

      nums.forEach(el => {
        const tgt  = +el.dataset.t;        // Get the target number from data-t attribute
        const step = tgt / (1800 / 16);    // Calculate increment per frame (1800ms duration, 16ms per frame)
        let cur = 0;                        // Start counting from 0

        // setInterval runs every 16ms (~60fps) to increment the number
        const t = setInterval(() => {
          cur += step; // Add one step to current value
          if(cur >= tgt) {           // If we've reached or passed the target
            cur = tgt;               // Set exactly to target
            clearInterval(t);        // Stop the interval
          }
          el.textContent = Math.floor(cur).toLocaleString(); // Display rounded number with commas
        }, 16);
      });
    }
  };

  // Run the check every time the user scrolls
  window.addEventListener('scroll', run, { passive: true });
}

/* ============================================================
   EVENT 1 — BUTTON CLICK (Collection Filter)
   Filters watch cards by category when filter buttons are clicked
   ============================================================ */
function initFilter() {
  const btns  = qa('.f-btn');  // Get all filter buttons (All, Classic, Sport, etc.)
  const cards = qa('.w-card'); // Get all watch card elements

  btns.forEach(b => b.addEventListener('click', () => {
    const f = b.dataset.f; // Get the category value from the button's data-f attribute

    // Remove 'active' class from all filter buttons first
    btns.forEach(x => x.classList.remove('active'));

    // Add 'active' class to the clicked button to highlight it
    b.classList.add('active');

    cards.forEach(c => {
      // Show the card if 'All' is selected or its category matches the filter
      if(f === 'all' || c.dataset.cat === f) {
        c.classList.remove('hide');           // Remove hide class to make card visible
        c.style.animation = 'none';           // Reset animation
        void c.offsetWidth;                   // Force browser to reflow (resets animation)
        c.style.animation = 'fadeUp .4s ease forwards'; // Re-apply fade-up animation
      } else {
        c.classList.add('hide'); // Hide cards that don't match the selected category
      }
    });
  }));
}

/* ============================================================
   EVENT 1 — BUTTON CLICK (Favourites / Heart Button)
   Saves or removes watches from the favourites list when heart is clicked
   ============================================================ */
let favs = {}; // Object to store saved favourite watches (key = watch ID)

function initFavourites() {
  // Use event delegation — listen on document for clicks on any heart button
  document.addEventListener('click', e => {
    const b = e.target.closest('.heart-btn'); // Find the clicked heart button
    if(!b) return; // Exit if click was not on a heart button

    // Read watch data stored in the button's data attributes
    const id    = b.dataset.id;
    const name  = b.dataset.name;
    const price = b.dataset.price;
    const img   = b.dataset.img;

    if(favs[id]) {
      // Watch already in favourites — remove it
      delete favs[id];
      toast(`Removed "${name}" from Favourites`); // Show toast notification
    } else {
      // Watch not in favourites — add it
      favs[id] = { id, name, price, img }; // Save watch data to favs object
      b.classList.add('pop');               // Trigger heart pop animation
      setTimeout(() => b.classList.remove('pop'), 380); // Remove animation class after 380ms
      toast(`Added "${name}" to Favourites ♡`); // Show toast notification
    }

    syncHearts();   // Update heart button active states across all cards
    updateBadge();  // Update the favourites count badge in the navbar
    renderFavs();   // Re-render the favourites section
  });
}

// Updates all heart buttons to show filled/unfilled based on current favourites
function syncHearts() {
  qa('.heart-btn').forEach(b => {
    // Add 'active' class if this watch is in favs, remove it if not
    b.classList.toggle('active', !!favs[b.dataset.id]);
  });
}

// Updates the favourites count badge number in the navbar
function updateBadge() {
  const n     = Object.keys(favs).length; // Count total saved favourites
  const badge = $('favBadge');            // Get the badge element
  badge.textContent = n;                  // Update the number displayed
  badge.classList.add('pop');             // Trigger pop animation on badge
  setTimeout(() => badge.classList.remove('pop'), 220); // Remove animation after 220ms
}

// Renders all favourite watch cards in the favourites section
function renderFavs() {
  const grid  = $('favGrid');  // The favourites grid container
  const empty = $('favEmpty'); // The empty state message element

  // Remove all existing favourite cards before re-rendering
  qa('.fav-card', grid).forEach(el => el.remove());

  const items = Object.values(favs); // Convert favs object to an array

  // Show empty message if no favourites, hide it if there are some
  empty.style.display = items.length ? 'none' : 'flex';

  // Create and add a card for each saved favourite
  items.forEach(item => {
    const card = document.createElement('div'); // Create a new div element
    card.className = 'fav-card';                // Give it the fav-card class

    // Build the inner HTML of the card with image, name, price, and remove button
    card.innerHTML = `
      <img src="${item.img}" alt="${item.name}" loading="lazy"/>
      <div class="fav-info">
        <h4>${item.name}</h4>
        <p class="fav-price">${item.price}</p>
        <button class="btn-rem" data-rid="${item.id}">✕ &nbsp;Remove</button>
      </div>`;

    // Add click event to the Remove button inside the card
    card.querySelector('.btn-rem').addEventListener('click', () => {
      delete favs[item.id]; // Remove watch from favs object
      card.remove();         // Remove the card from the DOM
      syncHearts();          // Update heart buttons
      updateBadge();         // Update badge count
      renderFavs();          // Re-render favourites
      toast(`Removed "${item.name}"`); // Show notification
    });

    grid.appendChild(card); // Add the completed card to the favourites grid
  });
}

/* ============================================================
   EVENT 8 — VIDEO EVENTS
   Handles play, pause, end, timeupdate, error, and loadeddata video events
   ============================================================ */
function initVideo() {
  const vid   = $('mainVid');  // The main video element
  const pBtn  = $('playBtn'); // The play/pause button in the controls
  const iPlay = $('iPlay');   // The play icon SVG
  const iPause= $('iPause');  // The pause icon SVG
  const mBtn  = $('muteBtn'); // The mute/unmute button
  const track = $('vcTrack'); // The progress bar track element
  const fill  = $('vcFill');  // The progress bar fill element
  const time  = $('vcTime');  // The current time display
  const fsBtn = $('fsBtn');   // The fullscreen button
  const stat  = $('vidStat'); // The status overlay (Playing, Paused, etc.)

  if(!vid) return; // Exit if video element doesn't exist on the page

  // Helper: Shows a status message on the video for a set duration
  const showStat = (msg, ms=2000) => {
    stat.textContent = msg;      // Set the message text
    stat.classList.add('on');    // Make the status visible
    clearTimeout(stat._t);       // Clear any previous hide timer
    stat._t = setTimeout(() => stat.classList.remove('on'), ms); // Hide after ms milliseconds
  };

  // Helper: Formats seconds into mm:ss time format (e.g. 90 = "1:30")
  const fmt = s => `${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;

  // Helper: Switches between play and pause icons in the button
  const setUI = p => {
    iPlay.style.display  = p ? 'none' : ''; // Show play icon only when paused
    iPause.style.display = p ? '' : 'none'; // Show pause icon only when playing
  };

  // VIDEO EVENT: Fires when the video starts playing
  vid.addEventListener('play', () => {
    setUI(true);             // Switch button to show pause icon
    showStat('▶  Playing'); // Show Playing status
  });

  // VIDEO EVENT: Fires when the video is paused
  vid.addEventListener('pause', () => {
    setUI(false);           // Switch button to show play icon
    showStat('⏸  Paused'); // Show Paused status
  });

  // VIDEO EVENT: Fires when the video finishes playing
  vid.addEventListener('ended', () => {
    setUI(false);                           // Switch button to show play icon
    fill.style.width = '0%';               // Reset progress bar to zero
    showStat('⏹  Film ended — Thank you'); // Show ended message
  });

  // VIDEO EVENT: Fires when video data has been loaded and is ready to play
  vid.addEventListener('loadeddata', () => showStat('✓  Film ready'));

  // VIDEO EVENT: Fires if there is an error loading or playing the video
  vid.addEventListener('error', () => showStat('⚠  Video unavailable'));

  // VIDEO EVENT: Fires repeatedly as the video plays to update the progress bar
  vid.addEventListener('timeupdate', () => {
    if(!vid.duration) return; // Skip if video duration is not yet known
    fill.style.width = ((vid.currentTime / vid.duration) * 100) + '%'; // Update progress bar width
    time.textContent = fmt(vid.currentTime); // Update the time display
  });

  // Function to toggle between play and pause
  const toggle = () => vid.paused ? vid.play() : vid.pause();

  // Click on the video itself — toggle play/pause
  vid.addEventListener('click', toggle);

  // Click the play button in the controls — toggle play/pause
  pBtn.addEventListener('click', toggle);

  // Click the mute button — toggle mute on and off
  mBtn.addEventListener('click', () => {
    vid.muted = !vid.muted;                              // Toggle muted state
    mBtn.style.opacity = vid.muted ? '.35' : '1';       // Dim button when muted
    showStat(vid.muted ? '🔇  Muted' : '🔊  Unmuted'); // Show mute status
  });

  // Click on the progress bar — seek to that position in the video
  track.addEventListener('click', e => {
    if(!vid.duration) return;                          // Exit if duration not known
    const r = track.getBoundingClientRect();           // Get progress bar position/size
    vid.currentTime = ((e.clientX - r.left) / r.width) * vid.duration; // Calculate and set time
  });

  // Click fullscreen button — toggle fullscreen mode
  fsBtn.addEventListener('click', () => {
    document.fullscreenElement ? document.exitFullscreen() : vid.requestFullscreen?.();
  });

  // Expose the toggle function globally so keyboard shortcut (Space) can use it
  window._vidToggle = toggle;
}

/* ============================================================
   EVENT 1 — BUTTON CLICK (Quick View Modal)
   Opens a modal popup with full watch details when Quick View is clicked
   ============================================================ */
function initModal() {
  const ov = $('modalOv'); // The modal overlay (dark background)
  const bd = $('modalBd'); // The modal body where content is injected
  const mx = $('modalX');  // The close (X) button on the modal

  // Function to open the modal with a specific watch's details
  const open = id => {
    const w = WD[id]; // Look up the watch data by ID
    if(!w) return;    // Exit if no watch found for this ID

    // Build the specs HTML by looping through the watch specs object
    const specs = Object.entries(w.specs)
      .map(([k,v]) => `<div class="sp"><strong>${k}</strong><span>${v}</span></div>`)
      .join('');

    // Inject the full watch details HTML into the modal body
    bd.innerHTML = `
      <img class="modal-img" src="${w.img}" alt="${w.name}"/>
      <div class="modal-det">
        <p class="modal-cat">${w.cat}</p>
        <h3 class="modal-name">${w.name}</h3>
        <p class="modal-ref">${w.ref}</p>
        <div class="modal-rule"></div>
        <p class="modal-desc">${w.desc}</p>
        <div class="modal-specs">${specs}</div>
        <p class="modal-price">${w.price}</p>
        <a href="#contact" class="btn-pink" id="mEnq">Enquire Now</a>
      </div>`;

    ov.classList.add('on');                  // Show the modal overlay
    document.body.style.overflow = 'hidden'; // Prevent background scrolling

    // Close modal when Enquire Now is clicked (goes to contact section)
    $('mEnq')?.addEventListener('click', close);
  };

  // Function to close the modal
  const close = () => {
    ov.classList.remove('on');    // Hide the modal overlay
    document.body.style.overflow = ''; // Re-enable background scrolling
  };

  // Listen for clicks on any Quick View button using event delegation
  document.addEventListener('click', e => {
    const b = e.target.closest('.btn-qv'); // Find the Quick View button that was clicked
    if(b) open(b.dataset.id);              // Open modal with the watch ID from data-id
  });

  // Click the X button to close the modal
  mx.addEventListener('click', close);

  // Click outside the modal box (on the overlay) to close
  ov.addEventListener('click', e => { if(e.target === ov) close(); });

  // Expose functions globally so the ESC keyboard shortcut can close the modal
  window._modalClose = close;
  window._modalOpen  = () => ov.classList.contains('on'); // Returns true if modal is open
}

/* ============================================================
   EVENT 3 — FORM SUBMISSION
   Validates the contact form and handles the submit event
   ============================================================ */
function initForm() {
  const form   = $('cForm');    // The contact form element
  const fN     = $('cN');       // Full name input field
  const fE     = $('cE');       // Email address input field
  const fM     = $('cM');       // Message textarea field
  const btnTxt = $('cBtnTxt'); // The text inside the submit button
  const ok     = $('cOk');     // The success message element

  if(!form) return; // Exit if the form doesn't exist on the page

  // Validate name field when user leaves it (blur = clicking away)
  fN.addEventListener('blur', vN);

  // Validate email field when user leaves it
  fE.addEventListener('blur', vE);

  // Validate message field when user leaves it
  fM.addEventListener('blur', vMsg);

  // Clear name error as the user types and the value becomes valid
  fN.addEventListener('input', () => {
    if(fN.value.trim().length > 1) {
      fN.classList.replace('err', 'ok'); // Change border from red to green
      $('cNerr').textContent = '';       // Clear the error message
    }
  });

  // Clear email error as the user types and the value becomes valid
  fE.addEventListener('input', () => {
    if(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fE.value)) { // Check if email format is valid
      fE.classList.replace('err', 'ok'); // Change border from red to green
      $('cEerr').textContent = '';       // Clear the error message
    }
  });

  // Listen for the form submit event
  form.addEventListener('submit', e => {
    e.preventDefault(); // Prevent the page from refreshing on submit

    // Run all three validations and check if all passed
    const valid = vN() & vE() & vMsg(); // & ensures ALL validations run even if one fails

    if(!valid) {
      shake(form); // Shake the form to alert the user of errors
      return;      // Stop here if form is invalid
    }

    // Show sending state on the button
    btnTxt.textContent = 'Sending…';

    // Simulate form submission with a 1.8 second delay
    setTimeout(() => {
      form.reset(); // Clear all form fields

      // Remove ok/err styling from all inputs and textareas
      qa('input,textarea', form).forEach(el => el.classList.remove('ok', 'err'));

      btnTxt.textContent = 'Send Enquiry'; // Reset button text
      ok.style.display = 'block';          // Show the success message

      // Hide the success message after 5.5 seconds
      setTimeout(() => ok.style.display = 'none', 5500);
    }, 1800);
  });

  // Helper: Applies 'err' or 'ok' class to an input field
  function mark(el, c) {
    el.classList.remove('err', 'ok'); // Remove existing state classes
    el.classList.add(c);              // Add the new state class
  }

  // Validate the name field — must be at least 2 characters
  function vN() {
    if(fN.value.trim().length < 2) {
      mark(fN, 'err');                              // Mark field as error
      $('cNerr').textContent = 'Please enter your full name.'; // Show error message
      return false; // Validation failed
    }
    mark(fN, 'ok');           // Mark field as valid
    $('cNerr').textContent = ''; // Clear error message
    return true; // Validation passed
  }

  // Validate the email field — must match standard email format
  function vE() {
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fE.value)) { // Regex test for valid email
      mark(fE, 'err');
      $('cEerr').textContent = 'Please enter a valid email.';
      return false;
    }
    mark(fE, 'ok');
    $('cEerr').textContent = '';
    return true;
  }

  // Validate the message field — must be at least 10 characters
  function vMsg() {
    if(fM.value.trim().length < 10) {
      mark(fM, 'err');
      $('cMerr').textContent = 'Please write at least 10 characters.';
      return false;
    }
    mark(fM, 'ok');
    $('cMerr').textContent = '';
    return true;
  }

  // Shake animation — moves the form left and right to signal an error
  function shake(el) {
    [8, -8, 5, -5, 0].forEach((x, i) => {
      // Each value shifts the form by x pixels, delayed by i*60ms for a shake effect
      setTimeout(() => el.style.transform = `translateX(${x}px)`, i * 60);
    });
  }
}

/* ============================================================
   EVENT 1 — BUTTON CLICK (Scroll To Top Button)
   Shows a button to scroll back to the top and handles its click
   ============================================================ */
function initScrollTop() {
  const btn = $('topBtn'); // The scroll-to-top arrow button

  // Show or hide the button based on how far the user has scrolled
  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 480); // Show button after 480px scroll
  }, { passive: true });

  // When clicked, smoothly scroll the page back to the very top
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ============================================================
   EVENT 2 — KEYBOARD EVENT
   Listens for key presses and triggers actions based on the key
   ============================================================ */
function initKeyboard() {
  // Listen for any key press anywhere on the document
  document.addEventListener('keydown', e => {

    // Check if the user is currently typing in a form field
    const inField = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName);

    // ESC key — close modal or sidebar if open (works even when in a field)
    if(e.key === 'Escape') {
      if(window._modalOpen?.()) {
        window._modalClose();           // Close the modal
        toast('ESC — Modal closed');    // Show notification
      } else if(window._sb?.isOpen()) {
        window._sb.close();             // Close the sidebar
        toast('ESC — Sidebar closed'); // Show notification
      }
      return; // Stop processing other keys
    }

    // If user is typing in a form field, ignore all other shortcuts
    if(inField) return;

    // Handle other keyboard shortcuts
    switch(e.key) {
      case 'm': case 'M':
        // M key — toggle the sidebar open or closed
        window._sb?.isOpen() ? window._sb.close() : window._sb?.open();
        toast('M — Menu toggled');
        break;

      case 'f': case 'F':
        // F key — scroll smoothly to the Favourites section
        document.getElementById('favs')?.scrollIntoView({ behavior: 'smooth' });
        toast('F — Jumped to Favourites');
        break;

      case 'c': case 'C':
        // C key — scroll smoothly to the Collection section
        document.getElementById('coll')?.scrollIntoView({ behavior: 'smooth' });
        toast('C — Jumped to Collection');
        break;

      case ' ':
        // Spacebar — toggle video play/pause
        e.preventDefault(); // Prevent page from scrolling down on spacebar
        window._vidToggle?.();
        toast('Space — Video toggled');
        break;

      case '?':
        // ? key — show or hide the keyboard shortcuts panel
        $('kbPanel').classList.toggle('on');
        break;

      case 'ArrowUp':
        // Up Arrow key — scroll back to the top of the page
        e.preventDefault(); // Prevent default arrow key scroll behavior
        window.scrollTo({ top: 0, behavior: 'smooth' });
        toast('↑ — Back to top');
        break;
    }
  });
}

/* ============================================================
   EVENT 5 — WINDOW RESIZE EVENT
   Detects when the browser window is resized and shows current dimensions
   ============================================================ */
function initWindowResize() {
  const n = $('rNotice'); // The resize notice element shown in top-right corner
  let t;                  // Timer variable to hide the notice after a delay

  const renderResizeStatus = () => {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const mode = width <= 768 ? 'Mobile' : width <= 1100 ? 'Tablet' : 'Desktop';

    n.textContent = `${mode} — ${width} × ${height} px`;
    document.body.classList.toggle('viewport-mobile', width <= 768);
  };

  // Listen for the resize event on the window
  window.addEventListener('resize', () => {
    renderResizeStatus();

    n.classList.add('on');  // Show the resize notice
    clearTimeout(t);         // Clear any existing hide timer

    // Hide the notice after 1.6 seconds of no resizing
    t = setTimeout(() => n.classList.remove('on'), 1600);

    // Close sidebar if the window becomes wide enough for desktop view
    if (window._sb?.isOpen && window.innerWidth > 1100) window._sb.close();

    // Also re-check scroll reveal elements in case layout changed
    qa('.sr').forEach(el => {
      if(el.getBoundingClientRect().top < window.innerHeight - 70) el.classList.add('show');
    });
  });

  // Run once on load so the notice and body class are set correctly
  renderResizeStatus();
}

/* ============================================================
   KEYBOARD SHORTCUTS PANEL — Close Button
   Closes the keyboard shortcuts panel when X is clicked
   ============================================================ */
function initKbPanel() {
  // Listen for click on the close button inside the keyboard shortcuts panel
  $('kbX')?.addEventListener('click', () => $('kbPanel').classList.remove('on'));
}

/* ============================================================
   TOAST NOTIFICATION
   Shows a small popup message at the bottom of the screen
   ============================================================ */
function toast(msg) {
  const el = $('toast');      // Get the toast notification element
  el.textContent = msg;       // Set the message to display
  el.classList.add('on');     // Make it visible
  clearTimeout(el._t);        // Clear any previous hide timer
  // Hide the toast after 2.3 seconds
  el._t = setTimeout(() => el.classList.remove('on'), 2300);
}

/* ============================================================
   LIVE GENEVA CLOCK
   Shows a live clock in the footer that updates every second
   ============================================================ */
function initClock() {
  // Helper to pad single digit numbers with a leading zero (e.g. 9 → "09")
  const p = n => String(n).padStart(2, '0');

  // Run every 1000ms (1 second) to update the clock
  setInterval(() => {
    const el = $('ftClock'); // Get the footer clock element
    if(!el) return;          // Exit if element doesn't exist

    // Save the original text the first time
    if(!el._o) el._o = el.textContent;

    // Get the current time in Geneva timezone (Switzerland)
    const cet = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Zurich' }));

    // Alternate between showing the clock and the original text every 5 seconds
    el.textContent = Math.floor(Date.now() / 5000) % 2 === 0
      ? `Geneva — ${p(cet.getHours())}:${p(cet.getMinutes())}:${p(cet.getSeconds())} CET` // Show live clock
      : el._o; // Show original text (Est. 1924 · Geneva, Switzerland)
  }, 1000);
}