// الانتظار حتى يتم تحميل كل محتوى الصفحة
document.addEventListener("DOMContentLoaded", () => {

    // 1. العثور على زر الثلاث شرط
    const menuToggleButton = document.querySelector(".menu-toggle-btn");
    
    // 2. العثور على القائمة الرئيسية
    const mainNav = document.querySelector(".main-nav");

    // 3. إضافة "مستمع" لحدث الضغط (Click)
    menuToggleButton.addEventListener("click", () => {
        // عند الضغط، قم بإضافة أو إزالة كلاس "mobile-active"
        mainNav.classList.toggle("mobile-active");
    });

});