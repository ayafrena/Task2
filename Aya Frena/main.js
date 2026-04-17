document.querySelectorAll('.course-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transform = "scale(1.05)";
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = "scale(1)";
  });
});
function handleScrollActions() {
    
    const navbar = document.querySelector('.navbar');
if (window.scrollY > 50) {
    navbar.style.padding = "10px 5%";
    navbar.style.background = "rgba(255, 255, 255, 0.95)"; 
} else {
    navbar.style.padding = "15px 5%";
    navbar.style.background = "rgba(255, 255, 255, 0.85)"; 
}

    const reveals = document.querySelectorAll(".reveal");
    for (let i = 0; i < reveals.length; i++) {
        let windowHeight = window.innerHeight;
        let elementTop = reveals[i].getBoundingClientRect().top;
        let elementVisible = 150; 

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        }
    }
}

// تشغيل الوظيفة عند عمل سكرول
window.addEventListener("scroll", handleScrollActions);

// تشغيل الوظيفة مرة واحدة عند تحميل الصفحة للتأكد من ظهور العناصر العلوية
window.addEventListener("load", handleScrollActions);