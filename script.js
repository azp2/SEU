// ننتظر حتى يتم تحميل الصفحة بالكامل لضمان عمل كل الأكواد
document.addEventListener('DOMContentLoaded', () => {

    /* =================================
        1. كود القائمة الجانبية (Sidebar)
       ================================= */
    const sidebar = document.getElementById('sidebar');
    const sidebarToggle = document.querySelector('.sidebar-toggle');
    const sidebarClose = document.querySelector('.sidebar-close');

    function toggleSidebar() {
        if (sidebar && sidebarToggle) { // التأكد من وجود العناصر
            sidebar.classList.toggle('active');
            sidebarToggle.classList.toggle('active');
        }
    }

    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', toggleSidebar);
    }
    if (sidebarClose) {
        sidebarClose.addEventListener('click', toggleSidebar);
    }
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && sidebar && sidebar.classList.contains('active')) {
            toggleSidebar();
        }
    });

    /* =================================
        2. كود القوائم المتداخلة (Dropdown Nested)
       ================================= */
    var toggles = document.querySelectorAll('.submenu-toggle');
    toggles.forEach(function(toggle) {
        toggle.addEventListener('click', function(e) {
            e.preventDefault(); 
            var parentLi = this.parentElement;
            parentLi.classList.toggle('open');
        });
    });

    /* =================================
        3. كود تفعيل زر التذكرة العائم والنموذج (Modal/FAB)
       ================================= */
    const openBtn = document.getElementById('openTicketBtn');
    const closeBtn = document.getElementById('closeTicketBtn');
    const modal = document.getElementById('ticketModal');

    if (openBtn && modal) {
        openBtn.addEventListener('click', () => {
            modal.classList.add('active');
        });
    }
    if (closeBtn && modal) {
        closeBtn.addEventListener('click', () => {
            modal.classList.remove('active');
        });
    }
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    }
    const ticketForm = document.getElementById('ticketForm');
    if (ticketForm) {
        ticketForm.addEventListener('submit', (e) => {
            e.preventDefault(); 
            alert('تم إرسال التذكرة بنجاح (هذه رسالة تجريبية)!');
            modal.classList.remove('active'); 
        });
    }

    /* =================================
       == ربط "اتصل بنا" في الهيدر بالبوب أب ==
       ================================= */
    // 1. جلب زر "اتصل بنا" من الهيدر
    const headerContactLink = document.getElementById('headerContactBtn');
    
    // 2. إضافة حدث النقر (modal تم تعريفه مسبقاً)
    if (headerContactLink && modal) {
        headerContactLink.addEventListener('click', (e) => {
            
            // (مهم) منع الرابط من القفز لأعلى الصفحة
            e.preventDefault(); 
            
            // إظهار النموذج
            modal.classList.add('active');
        });
    }

    /* =================================
       == (جديد) ربط "اتصل بنا" في الفوتر بالبوب أب ==
       ================================= */
    // 1. جلب زر "اتصل بنا" الجديد من الفوتر
    const footerContactLink = document.getElementById('footerContactBtn');
    
    // 2. إضافة حدث النقر (modal تم تعريفه مسبقاً)
    if (footerContactLink && modal) {
        footerContactLink.addEventListener('click', (e) => {
            e.preventDefault(); // منع الرابط من القفز
            modal.classList.add('active'); // إظهار النموذج
        });
    }
    
    // (اختياري) ربط الزر الآخر في الفوتر "تواجه مشكلة"
    const footerProblemLink = document.getElementById('footerContactBtnProblem');
    if (footerProblemLink && modal) {
        footerProblemLink.addEventListener('click', (e) => {
            e.preventDefault(); 
            modal.classList.add('active'); 
        });
    }
    /* === نهاية الإضافة === */


    /* =================================
        4. كود حركة الزر العائم (FAB Scroll)
       ================================= */
    const fab = document.getElementById('openTicketBtn');
    if (fab) {
        let lastScrollY = window.scrollY; 
        window.addEventListener('scroll', () => {
            if (window.scrollY <= 100) { 
                fab.classList.remove('hidden');
                lastScrollY = window.scrollY < 0 ? 0 : window.scrollY; 
                return;
            }
            if (window.scrollY > lastScrollY) {
                fab.classList.add('hidden'); 
            } else {
                fab.classList.remove('hidden'); 
            }
            lastScrollY = window.scrollY < 0 ? 0 : window.scrollY;
        });
    }

    /* =================================
        5. كود القائمة الجانبية لصفحة "عن المعهد" (About Page Side Nav Scroll)
       ================================= */
    const sections = document.querySelectorAll('.main-content section');
    const navLi = document.querySelectorAll('.side-nav ul li a');
    // نتأكد أننا في الصفحة الصحيحة وأن العناصر موجودة
    if (sections.length > 0 && navLi.length > 0) {
        window.addEventListener('scroll', () => {
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                // استخدام window.pageYOffset بدلاً من pageYOffset مباشرة
                if (window.pageYOffset >= sectionTop - 150) { 
                    current = section.getAttribute('id');
                }
            });
            navLi.forEach(a => {
                a.classList.remove('active');
                if (a.getAttribute('href') === '#' + current) {
                    a.classList.add('active');
                }
            });
        });
    }

}); // نهاية 'DOMContentLoaded' الرئيسي

/* =================================
    6. كود تفعيل سلايدر شركاء النجاح (Swiper)
   ================================= */
// التأكد من وجود العنصر قبل تفعيل السلايدر لتجنب الأخطاء في الصفحات الأخرى
if (document.querySelector(".myPartnersSlider")) {
    var swiper = new Swiper(".myPartnersSlider", {
        slidesPerView: 4, 
        spaceBetween: 20,
        loop: true,
        pagination: {
            el: ".partners-slider-area .swiper-pagination",
            clickable: true, 
        },
        autoplay: {
            delay: 2500, 
            disableOnInteraction: false, 
        },
        breakpoints: {
            0: {
                slidesPerView: 2, 
                spaceBetween: 10
            },
            576: {
                slidesPerView: 3, 
                spaceBetween: 20
            },
            992: {
                slidesPerView: 4, 
                spaceBetween: 20
            }
        }
    });
}