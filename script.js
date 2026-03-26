// 1. Smooth Scroll
function scrollToSection(id) {
    const element = document.getElementById(id);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// 2. Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// 3. Review Letter Submission
document.getElementById('reviewForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('revName').value;
    const rating = document.getElementById('revStar').value;
    const message = document.getElementById('revMessage').value;
    const stars = "⭐".repeat(rating);

    // Create new card
    const card = document.createElement('div');
    card.className = 'review-card fade-in appear';
    card.innerHTML = `
        <div class="stars">${stars}</div>
        <p>"${message}"</p>
        <span class="customer">- คุณ${name}</span>
    `;

    const list = document.getElementById('reviewList');
    list.prepend(card); // Add to top

    alert('ขอบคุณสำหรับจดหมายรีวิวครับ!');
    this.reset();
});

// 4. Reveal Animations
const observerOptions = { threshold: 0.1 };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('appear');
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
// ระบบเลือกดาว (Star Rating)
document.querySelectorAll('.star-item').forEach(star => {
    star.addEventListener('click', function() {
        const val = this.getAttribute('data-value');
        document.getElementById('revStarHidden').value = val;
        
        // จัดการสีดาว
        document.querySelectorAll('.star-item').forEach(s => s.classList.remove('selected'));
        this.classList.add('selected');
    });
});

// ระบบส่งรีวิว
document.getElementById('reviewForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('revName').value;
    const starCount = document.getElementById('revStarHidden').value;
    const message = document.getElementById('revMessage').value;

    const newReview = document.createElement('div');
    newReview.className = 'review-card fade-in appear';
    newReview.innerHTML = `
        <div class="stars">${"⭐".repeat(starCount)}</div>
        <p>"${message}"</p>
        <span class="customer">- คุณ${name}</span>
    `;

    document.getElementById('reviewList').prepend(newReview);
    this.reset();
    alert("ส่งโปสการ์ดเรียบร้อยแล้ว!");
});