
const menuBtn=document.querySelector('.menu-btn');
const navlinks=document.querySelector('.navlinks');
if(menuBtn) menuBtn.addEventListener('click',()=>navlinks.classList.toggle('open'));

document.querySelectorAll('.navlinks a').forEach(a=>a.addEventListener('click',()=>navlinks?.classList.remove('open')));

const revealObserver=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');revealObserver.unobserve(e.target)}})
},{threshold:.08});
document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));

document.querySelectorAll('[data-count]').forEach(el=>{
  const target=Number(el.dataset.count), suffix=el.dataset.suffix||'';
  let done=false;
  const obs=new IntersectionObserver(entries=>{
    if(entries[0].isIntersecting && !done){
      done=true; let start=0, step=Math.max(1,Math.ceil(target/50));
      const tick=()=>{start=Math.min(target,start+step);el.textContent=start.toLocaleString()+suffix;if(start<target)requestAnimationFrame(tick)}
      tick(); obs.disconnect();
    }
  }); obs.observe(el);
});

const gallery1Data = [{"src": "assets/gallery/project-01.jpg", "title": "Sunita Enterprises — Project & Work Photo 01", "category": "Projects"}, {"src": "assets/gallery/project-02.jpg", "title": "Sunita Enterprises — Project & Work Photo 02", "category": "Projects"}, {"src": "assets/gallery/project-03.jpg", "title": "Sunita Enterprises — Project & Work Photo 03", "category": "Projects"}, {"src": "assets/gallery/project-04.jpg", "title": "Sunita Enterprises — Project & Work Photo 04", "category": "Projects"}];
const gallery1Root=document.querySelector('[data-gallery1]');
if(gallery1Root){
  gallery1Data.forEach(item=>{
    const btn=document.createElement('button');
    btn.innerHTML=`<img src="${item.src}" alt="${item.title}" loading="lazy">`;
    btn.dataset.category=item.category;
    btn.addEventListener('click',()=>openModal(item.src,item.title));
    gallery1Root.appendChild(btn);
  });
}
const gallery2Data = [{"src": "assets/gallery/project-05.jpg", "title": "Sunita Enterprises — Project & Work Photo 05", "category": "Projects"}, {"src": "assets/gallery/project-06.jpg", "title": "Sunita Enterprises — Project & Work Photo 06", "category": "Projects"}, {"src": "assets/gallery/project-07.jpg", "title": "Sunita Enterprises — Project & Work Photo 07", "category": "Projects"}, {"src": "assets/gallery/project-08.jpg", "title": "Sunita Enterprises — Project & Work Photo 08", "category": "Projects"}];
const gallery2Root=document.querySelector('[data-gallery2]');
if(gallery2Root){
  gallery2Data.forEach(item=>{
    const btn=document.createElement('button');
    btn.innerHTML=`<img src="${item.src}" alt="${item.title}" loading="lazy">`;
    btn.dataset.category=item.category;
    btn.addEventListener('click',()=>openModal(item.src,item.title));
    gallery2Root.appendChild(btn);
  });
}
const gallery3Data = [{"src": "assets/gallery/project-09.jpg", "title": "Sunita Enterprises — Project & Work Photo 09", "category": "Projects"}, {"src": "assets/gallery/project-10.jpg", "title": "Sunita Enterprises — Project & Work Photo 10", "category": "Projects"}, {"src": "assets/gallery/project-11.jpg", "title": "Sunita Enterprises — Project & Work Photo 11", "category": "Projects"}, {"src": "assets/gallery/project-12.jpg", "title": "Sunita Enterprises — Project & Work Photo 12", "category": "Projects"}];
const gallery3Root=document.querySelector('[data-gallery3]');
if(gallery3Root){
  gallery3Data.forEach(item=>{
    const btn=document.createElement('button');
    btn.innerHTML=`<img src="${item.src}" alt="${item.title}" loading="lazy">`;
    btn.dataset.category=item.category;
    btn.addEventListener('click',()=>openModal(item.src,item.title));
    gallery3Root.appendChild(btn);
  });
}
const gallery4Data = [{"src": "assets/gallery/project-13.jpg", "title": "Sunita Enterprises — Project & Work Photo 13", "category": "Projects"}, {"src": "assets/gallery/project-14.jpg", "title": "Sunita Enterprises — Project & Work Photo 14", "category": "Projects"}, {"src": "assets/gallery/project-15.jpg", "title": "Sunita Enterprises — Project & Work Photo 15", "category": "Projects"}, {"src": "assets/gallery/project-16.jpg", "title": "Sunita Enterprises — Project & Work Photo 16", "category": "Projects"}];
const gallery4Root=document.querySelector('[data-gallery4]');
if(gallery4Root){
  gallery4Data.forEach(item=>{
    const btn=document.createElement('button');
    btn.innerHTML=`<img src="${item.src}" alt="${item.title}" loading="lazy">`;
    btn.dataset.category=item.category;
    btn.addEventListener('click',()=>openModal(item.src,item.title));
    gallery4Root.appendChild(btn);
  });
}
const gallery5Data = [{"src": "assets/gallery/project-17.jpg", "title": "Sunita Enterprises — Project & Work Photo 17", "category": "Projects"}, {"src": "assets/gallery/project-18.jpg", "title": "Sunita Enterprises — Project & Work Photo 18", "category": "Projects"}, {"src": "assets/gallery/project-19.jpg", "title": "Sunita Enterprises — Project & Work Photo 19", "category": "Projects"}, {"src": "assets/gallery/project-20.jpg", "title": "Sunita Enterprises — Project & Work Photo 20", "category": "Projects"}];
const gallery5Root=document.querySelector('[data-gallery5]');
if(gallery5Root){
  gallery5Data.forEach(item=>{
    const btn=document.createElement('button');
    btn.innerHTML=`<img src="${item.src}" alt="${item.title}" loading="lazy">`;
    btn.dataset.category=item.category;
    btn.addEventListener('click',()=>openModal(item.src,item.title));
    gallery5Root.appendChild(btn);
  });
}
const gallery6Data = [{"src": "assets/gallery/project-13.jpg", "title": "Sunita Enterprises — Project & Work Photo 13", "category": "Projects"}, {"src": "assets/gallery/project-14.jpg", "title": "Sunita Enterprises — Project & Work Photo 14", "category": "Projects"}, {"src": "assets/gallery/project-15.jpg", "title": "Sunita Enterprises — Project & Work Photo 15", "category": "Projects"}, {"src": "assets/gallery/project-16.jpg", "title": "Sunita Enterprises — Project & Work Photo 16", "category": "Projects"}];
const gallery6Root=document.querySelector('[data-gallery6]');
if(gallery6Root){
  gallery6Data.forEach(item=>{
    const btn=document.createElement('button');
    btn.innerHTML=`<img src="${item.src}" alt="${item.title}" loading="lazy">`;
    btn.dataset.category=item.category;
    btn.addEventListener('click',()=>openModal(item.src,item.title));
    gallery6Root.appendChild(btn);
  });
}
// 
const testimonialsData = [{"src": "assets/gallery/Ak_nobel.jpg", "title": "Sunita Enterprises — Certificate Photo 01", "category": "Projects"}, {"src": "assets/gallery/APL.jpg", "title": "Sunita Enterprises — Certificate Photo 02", "category": "Projects"}, {"src": "assets/gallery/Dr_fixit.jpg", "title": "Sunita Enterprises — Certificate Photo 03", "category": "Projects"}, {"src": "assets/gallery/NWP.jpg", "title": "Sunita Enterprises — Certificate Photo 04", "category": "Projects"},];
const testimonialsRoot=document.querySelector('[data-testimonials]');
if(testimonialsRoot){
  testimonialsData.forEach(item=>{
    const btn=document.createElement('button');
    btn.innerHTML=`<img src="${item.src}" alt="${item.title}" loading="lazy">`;
    btn.dataset.category=item.category;
    btn.addEventListener('click',()=>openModal(item.src,item.title));
    testimonialsRoot.appendChild(btn);
  });
}
// 


const modal=document.querySelector('.modal');
const modalImg=document.querySelector('.modal img');
const modalCaption=document.querySelector('.modal-caption');
function openModal(src,title){if(!modal)return;modalImg.src=src;modalImg.alt=title;modalCaption.textContent=title;modal.classList.add('open');document.body.style.overflow='hidden'}
function closeModal(){modal?.classList.remove('open');document.body.style.overflow=''}
document.querySelector('.close')?.addEventListener('click',closeModal);
modal?.addEventListener('click',e=>{if(e.target===modal)closeModal()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});

document.querySelectorAll('[data-projects]').forEach(root=>{
  const cards=[...root.querySelectorAll('[data-project]')];
  const search=document.querySelector('[data-project-search]');
  const year=document.querySelector('[data-project-year]');
  function filter(){
    const q=(search?.value||'').toLowerCase(), y=year?.value||'all';
    cards.forEach(c=>{
      const okText=c.textContent.toLowerCase().includes(q);
      const okYear=y==='all'||c.dataset.year===y;
      c.style.display=okText&&okYear?'':'none';
    });
  }
  search?.addEventListener('input',filter); year?.addEventListener('change',filter);
});

const form=document.querySelector('[data-contact-form]');
if(form){
  form.addEventListener('submit',e=>{
    e.preventDefault();
    if(!form.checkValidity()){form.reportValidity();return}
    const name=form.name.value.trim();
    document.querySelector('.notice').textContent=`Thank you, ${name}. Your enquiry has been prepared. Please use the email/phone details on this page to send it to Sunita Enterprises.`;
    document.querySelector('.notice').classList.add('show');
    form.reset();
  });
}

// /////////////////////////////////////////////

const track = document.getElementById('galleryTrack');
const container = document.querySelector('.gallery-container');
const dotsContainer = document.getElementById('dotsContainer');
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');
const progressBar = document.getElementById('progressBar');

const originalItems = Array.from(track.children);
const totalOriginal = originalItems.length;

let visibleCount = getVisibleCount();
let activeRealIndex = 0; 
let isMoving = false;

// Progress Animation Tracking References
let autoPlayTimeout;
let progressAnimationStart;
let elapsedPauseOffset = 0;
const slideDuration = 3000; 
let isAutoplayRunning = false;

// Lightbox References
let currentLightboxIndex = 0;
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxCounter = document.getElementById('lightboxCounter');

function getVisibleCount() {
  if (window.innerWidth >= 1024) return 4;
  if (window.innerWidth >= 600) return 2;
  return 1;
}

// 1. Core Reordering Structural Infinite Shift Rules
function shiftNext() {
  if (isMoving) return;
  isMoving = true;
  resetProgressTrack();

  const currentItems = Array.from(track.children);
  const firstItem = currentItems[0];
  const itemWidth = firstItem.getBoundingClientRect().width;

  track.style.transition = "transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)";
  track.style.transform = `translateX(-${itemWidth}px)`;

  track.addEventListener('transitionend', function onNextEnd() {
    track.removeEventListener('transitionend', onNextEnd);
    
    track.style.transition = "none";
    track.appendChild(firstItem); 
    track.style.transform = "translateX(0)";
    
    activeRealIndex = parseInt(track.children[0].getAttribute('data-index'));
    updateDotsState();
    isMoving = false;
    
    if (isAutoplayRunning) startProgressTicker();
  });
}

function shiftPrev() {
  if (isMoving) return;
  isMoving = true;
  resetProgressTrack();

  const currentItems = Array.from(track.children);
  const lastItem = currentItems[currentItems.length - 1];
  const itemWidth = lastItem.getBoundingClientRect().width;

  track.style.transition = "none";
  track.insertBefore(lastItem, track.firstChild);
  track.style.transform = `translateX(-${itemWidth}px)`;

  setTimeout(() => {
    track.style.transition = "transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)";
    track.style.transform = "translateX(0)";
  }, 20);

  track.addEventListener('transitionend', function onPrevEnd() {
    track.removeEventListener('transitionend', onPrevEnd);
    activeRealIndex = parseInt(track.children[0].getAttribute('data-index'));
    updateDotsState();
    isMoving = false;
    
    if (isAutoplayRunning) startProgressTicker();
  });
}

// 2. Interactive Dot Jumping Factory Logic
function jumpToImage(targetIndex) {
  if (isMoving || targetIndex === activeRealIndex) return;
  isMoving = true;
  resetProgressTrack();

  // Reorder nodes synchronously until target element sits at index 0 position
  let currentItems = Array.from(track.children);
  let safetyLoopCount = 0;
  
  while (parseInt(currentItems[0].getAttribute('data-index')) !== targetIndex && safetyLoopCount < totalOriginal) {
    track.appendChild(currentItems[0]);
    currentItems = Array.from(track.children);
    safetyLoopCount++;
  }

  // Draw jump coordinates with a neat localized opacity wash animation
  track.style.transition = "none";
  track.style.opacity = "0.3";
  
  setTimeout(() => {
    track.style.transition = "opacity 0.3s ease";
    track.style.opacity = "1";
    activeRealIndex = targetIndex;
    updateDotsState();
    isMoving = false;
    if (isAutoplayRunning) startProgressTicker();
  }, 50);
}

// 3. Dynamic Progress Ticker Layout Engine
function startProgressTicker() {
  isAutoplayRunning = true;
  progressAnimationStart = performance.now() - elapsedPauseOffset;
  
  function tick(now) {
    if (!isAutoplayRunning) return;
    const elapsed = now - progressAnimationStart;
    const percentage = Math.min((elapsed / slideDuration) * 100, 100);
    progressBar.style.width = `${percentage}%`;

    if (elapsed >= slideDuration) {
      elapsedPauseOffset = 0;
      shiftNext();
    } else {
      autoPlayTimeout = requestAnimationFrame(tick);
    }
  }
  autoPlayTimeout = requestAnimationFrame(tick);
}

function pauseProgressTicker() {
  if (!isAutoplayRunning) return;
  isAutoplayRunning = false;
  cancelAnimationFrame(autoPlayTimeout);
  elapsedPauseOffset = performance.now() - progressAnimationStart;
}

function resetProgressTrack() {
  cancelAnimationFrame(autoPlayTimeout);
  progressBar.style.width = "0%";
  elapsedPauseOffset = 0;
}

// 4. Fallback Image Error Hook Implementation
function setupResourceFailSafes() {
  const images = track.querySelectorAll('img');
  images.forEach(img => {
    img.addEventListener('error', function handleBrokenLink() {
      const parentNode = img.parentElement;
      const indexRef = parentNode.getAttribute('data-index');
      const fallbackCard = document.createElement('div');
      
      fallbackCard.className = "fallback-error-card";
      fallbackCard.innerHTML = `<strong>⚠️ Asset Unavailable</strong><br>Failed to retrieve resource [Index ${indexRef}]`;
      
      parentNode.replaceChild(fallbackCard, img);
    });
  });
}

// 5. Polished Lightbox Sub-System Architecture
function openLightbox(index) {
  currentLightboxIndex = index;
  lightbox.style.display = 'flex';
  updateLightboxContent();
  pauseProgressTicker();
}

function updateLightboxContent() {
  const targetImg = originalItems[currentLightboxIndex].querySelector('img');
  
  if (targetImg) {
    lightboxImg.style.display = "block";
    lightboxImg.src = targetImg.src;
    
    // Parse Alt contents into Bold H3 Headers and Paragraph Body tags
    const altMetaString = targetImg.alt || "Gallery Image;Asset View Preview Window";
    const splitArr = altMetaString.split(';');
    const titleHead = splitArr[0] || "Image Asset";
    const subCaptionText = splitArr[1] || "";
    
    lightboxCaption.innerHTML = `<h3>${titleHead}</h3>${subCaptionText ? `<p>${subCaptionText}</p>` : ''}`;
  } else {
    // If the image failed earlier, show a text placeholder instead of a broken graphic
    lightboxImg.style.display = "none";
    lightboxCaption.innerHTML = `<h3>Asset Unreachable</h3><p>Detailed view is unavailable for this entry.</p>`;
  }
  
  lightboxCounter.textContent = `${currentLightboxIndex + 1} / ${totalOriginal}`;
}

function moveLightboxImage(direction) {
  currentLightboxIndex += direction;
  if (currentLightboxIndex >= totalOriginal) currentLightboxIndex = 0;
  if (currentLightboxIndex < 0) currentLightboxIndex = totalOriginal - 1;
  updateLightboxContent();
}

// Lightbox Event Listeners
document.getElementById('lbPrev').addEventListener('click', () => moveLightboxImage(-1));
document.getElementById('lbNext').addEventListener('click', () => moveLightboxImage(1));
document.getElementById('closeLightbox').addEventListener('click', closeLightboxView);

function closeLightboxView() {
  lightbox.style.display = 'none';
  if (container.matches(':hover')) {
    elapsedPauseOffset = 0; 
  } else {
    startProgressTicker();
  }
}

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox || e.target.classList.contains('lightbox-wrapper')) {
    closeLightboxView();
  }
});

document.addEventListener('keydown', (e) => {
  if (lightbox.style.display === 'flex') {
    if (e.key === "ArrowLeft") moveLightboxImage(-1);
    if (e.key === "ArrowRight") moveLightboxImage(1);
    if (e.key === "Escape") closeLightboxView();
  }
});

// 6. Native Touch & Swipe Integrations
let touchStartX = 0;
let touchEndX = 0;
track.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].clientX; }, {passive: true});
track.addEventListener('touchend', e => {
  touchEndX = e.changedTouches[0].clientX;
  if (touchEndX < touchStartX - 50) shiftNext();
  if (touchEndX > touchStartX + 50) shiftPrev();
}, {passive: true});

// 7. Initialize Runtime Engine State Environment
function setupDots() {
  dotsContainer.innerHTML = "";
  originalItems.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.className = 'dot';
    if (index === 0) dot.className = 'active';
    dot.addEventListener('click', () => jumpToImage(index));
    dotsContainer.appendChild(dot);
  });
}

function updateDotsState() {
  const dots = document.querySelectorAll('.dot');
  dots.forEach(dot => dot.classList.remove('active'));
  if (dots[activeRealIndex]) dots[activeRealIndex].classList.add('active');
}

nextBtn.addEventListener('click', shiftNext);
prevBtn.addEventListener('click', shiftPrev);

window.addEventListener('resize', () => {
  visibleCount = getVisibleCount();
  resetProgressTrack();
  if (isAutoplayRunning) startProgressTicker();
});

// Initial boot systems run sequence call hooks
setupDots();
setupResourceFailSafes();
startProgressTicker();

// Carousel Pause interactions when targeting mouse hover state actions
container.addEventListener('mouseenter', pauseProgressTicker);
container.addEventListener('mouseleave', () => {
  if (lightbox.style.display !== 'flex') startProgressTicker();
});

// Setup click action on track elements to delegate triggers cleanly onto Lightbox targets
track.addEventListener('click', (e) => {
  const clickedImg = e.target.closest('img');
  if (!clickedImg) return;
  const parentItem = clickedImg.closest('.gallery-item');
  if (parentItem) {
    const originalIdx = parseInt(parentItem.getAttribute('data-index'));
    openLightbox(originalIdx);
  }
});

// Setup click action on track elements to delegate triggers cleanly onto Lightbox targets
track.addEventListener('click', (e) => {
  const clickedImg = e.target.closest('img');
  if (!clickedImg) return;
  const parentItem = clickedImg.closest('.gallery-item-index');
  if (parentItem) {
    const originalIdx = parseInt(parentItem.getAttribute('data-index'));
    openLightbox(originalIdx);
  }
});

