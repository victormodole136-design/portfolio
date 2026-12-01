// Update footer year automatically
document.getElementById('year').textContent = new Date().getFullYear();

// Function to switch active section
function showSection(targetId) {
    // Hide all sections
    document.querySelectorAll('.page-section').forEach(section => {
        section.classList.remove('active');
    });

    // Remove active highlight from all nav tabs
    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.classList.remove('active');
    });

    // Show the selected section
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
        targetSection.classList.add('active');
    }

    // Highlight matching navigation link(s)
    document.querySelectorAll(`.nav-tab[data-target="${targetId}"]`).forEach(tab => {
        tab.classList.add('active');
    });

    // Scroll cleanly to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Listen for clicks on top navigation tabs and home buttons
document.querySelectorAll('.nav-tab, .nav-trigger').forEach(element => {
    element.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('data-target');
        showSection(targetId);
    });
});

/* Automatic Photo Gallery Slideshow */
let slideIndex = 0;
autoSlides();

function autoSlides() {
    let slides = document.getElementsByClassName("slide");
    if (slides.length === 0) return;

    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    slideIndex++;
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    slides[slideIndex - 1].style.display = "block";
    setTimeout(autoSlides, 3000);
}
