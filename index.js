
const gallery = document.querySelector('.gallery');
const filterButtons = document.querySelectorAll('.filters button[data-filter]');
const shuffleBtn = document.getElementById('shuffle-btn');
const lightbox = document.querySelector('.lightbox-modal');
const lightboxImg = document.querySelector('.lightbox-content img');
const lightboxCaption = document.querySelector('.lightbox-caption');
const closeBtn = document.getElementById('close-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

const images = [
    { src: "https://plus.unsplash.com/premium_photo-1673292293042-cafd9c8a3ab3?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", category: "nature", title: "Forest" },
    { src: "https://up.yimg.com/ib/th?id=OVFT.ck00RPWAfN_PYW2n2l_PQy&pid=News&w=400&h=228&c=14&qlt=90&dpr=2&rs=1", category: "nature", title: "Wildlife" },
    { src: "https://tse1.mm.bing.net/th/id/OIP.A2ZLz4hWC4NtVeJVS5am3QHaE6?pid=Api&P=0&h=180", category: "nature", title: "Mountain Tree Nature" },
    { src: "https://wallpapercave.com/wp/uUqxVHp.jpg", category: "nature", title: "Beautiful Nature" },

    { src: "https://images.pexels.com/photos/210186/pexels-photo-210186.jpeg?cs=srgb&dl=cascade-clouds-cool-wallpaper-210186.jpg&fm=jpg", category: "nature", title: "WaterFall" },

    { src: "https://tse3.mm.bing.net/th/id/OIP.Pi4n_ONiYsk5akGpNhuukAHaEK?pid=Api&P=0&h=180", category: "architecture", title: "Glass Building" },
    { src: "https://tse1.mm.bing.net/th/id/OIP.WhQECG2oTTQGJRmmFeQ0pAHaFL?pid=Api&P=0&h=180", category: "architecture", title: "Commercial Building" },
    { src: "https://images.adsttc.com/media/images/5e1f/b6bf/3312/fd05/e600/02d6/large_jpg/NAARO.jpg?1579136694", category: "architecture", title: "Kazakhstan Rising" },
    { src: "https://tse2.mm.bing.net/th/id/OIP.tABeaYYI42iW4D99Zu6ewwHaFN?pid=Api&P=0&h=180", category: "architecture", title: "Breathtaking Modern Architecture" },
    { src: "https://static1.bigstockphoto.com/5/6/4/large1500/465007643.jpg", category: "people", category: "people", title: "Business Group" },
    { src: "https://tse3.mm.bing.net/th/id/OIP.tZgcS_RsJd-34fRYUa97VgHaFj?pid=Api&P=0&h=180", category: "people", title: "Fashion Designer" },
    { src: "https://tse1.mm.bing.net/th/id/OIP.p8lKSl5AC-8Z7rZ3yBLcbQHaEK?pid=Api&P=0&h=180", category: "people", title: "Paris Fashion" },
    { src: "https://tse2.mm.bing.net/th/id/OIP.XDK28gahENTFk8mVlyuY8QHaE7?pid=Api&P=0&h=180", category: "People", title: "Cheerful diverse" },
];

let currentImageIndex = 0;
let filteredImages = [...images];

// Renders gallery items based on the provided array
const renderGallery = (items) => {
    gallery.innerHTML = '';
    items.forEach(item => {
        const galleryItem = document.createElement('div');
        galleryItem.classList.add('gallery-item');
        galleryItem.setAttribute('data-category', item.category);

        const img = document.createElement('img');
        img.src = `https://placehold.co/250x250/2a2a2a/f8f9fa?text=Loading...`;
        img.setAttribute('data-src', item.src);
        img.setAttribute('alt', item.title);
        img.classList.add('lazy-load');

        const overlay = document.createElement('div');
        overlay.classList.add('overlay');

        const caption = document.createElement('div');
        caption.classList.add('overlay-caption');
        caption.textContent = item.title;

        overlay.appendChild(caption);
        galleryItem.appendChild(img);
        galleryItem.appendChild(overlay);
        gallery.appendChild(galleryItem);
    });
    lazyLoadImages();
};

const lazyLoadImages = () => {
    const lazyImages = document.querySelectorAll('.lazy-load');
    if ("IntersectionObserver" in window) {
        let observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy-load');
                    observer.unobserve(img);
                }
            });
        });
        lazyImages.forEach(img => observer.observe(img));
    } else {
        lazyImages.forEach(img => img.src = img.dataset.src);
    }
};

// Filter and re-render the gallery
const filterGallery = (category) => {
    if (category === 'all') {
        filteredImages = [...images];
    } else {
        filteredImages = images.filter(img => img.category === category);
    }
    renderGallery(filteredImages);
};

filterButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const selectedCategory = e.target.dataset.filter;
        filterButtons.forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');
        filterGallery(selectedCategory);
    });
});

// Shuffle images and update the filtered array
shuffleBtn.addEventListener('click', () => {
    // Fisher-Yates shuffle algorithm
    for (let i = filteredImages.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [filteredImages[i], filteredImages[j]] = [filteredImages[j], filteredImages[i]];
    }
    renderGallery(filteredImages);
});

// Lightbox modal logic
const openLightbox = (index) => {
    currentImageIndex = index;
    const item = filteredImages[currentImageIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.title;
    lightboxCaption.textContent = item.title;
    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    lightbox.focus();
};

const closeLightbox = () => {
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = 'auto';
};

const showImage = (index) => {
    if (filteredImages.length === 0) return;

    let newIndex = index;
    if (newIndex < 0) {
        newIndex = filteredImages.length - 1;
    } else if (newIndex >= filteredImages.length) {
        newIndex = 0;
    }
    currentImageIndex = newIndex;
    const item = filteredImages[currentImageIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.title;
    lightboxCaption.textContent = item.title;
};

gallery.addEventListener('click', (e) => {
    const target = e.target.closest('.gallery-item');
    if (target) {
        const index = [...gallery.querySelectorAll('.gallery-item')].indexOf(target);
        openLightbox(index);
    }
});

closeBtn.addEventListener('click', closeLightbox);
prevBtn.addEventListener('click', () => showImage(currentImageIndex - 1));
nextBtn.addEventListener('click', () => showImage(currentImageIndex + 1));

// Keyboard support
document.addEventListener('keydown', (e) => {
    if (lightbox.classList.contains('active')) {
        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowLeft') {
            showImage(currentImageIndex - 1);
        } else if (e.key === 'ArrowRight') {
            showImage(currentImageIndex + 1);
        }
    }
});

// Initial render
renderGallery(images);
