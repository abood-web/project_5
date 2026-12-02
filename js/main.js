$(document).ready(function() {
    $(".singInbtn").on("click", function(e) {
        e.preventDefault(); // هذا السطر هو السر، يمنع الرابط من تحديث الصفحة
        
        $(".singIndivp2").stop(true, true).slideToggle(400);
    });
});


// =============================================================================
// إضافات وإصلاحات
// =============================================================================

// ===== قايمة الموبايل: تفتح وتقفل بالضغط =====
// أيقونة Font Awesome بتتبدّل بـ svg بعد ما الصفحة تحمّل، فبنسمع على الأب مش على الأيقونة
var mobBox = document.querySelector(".mob_cont span");

function setMenu(isOpen) {
    mobBox.classList.toggle("menu-open", isOpen);
}

mobBox.addEventListener("click", function (e) {
    if (e.target.closest(".bar")) {
        setMenu(!mobBox.classList.contains("menu-open"));
    } else if (e.target.closest(".ul_bars a")) {
        setMenu(false);
    }
});

document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setMenu(false);
});

// ===== رسالة بدل ما الفورمات تعمل reload، وللينكات اللي ملهاش صفحة =====
var toast = document.createElement("p");
toast.className = "demo_toast";
toast.setAttribute("role", "status");
toast.setAttribute("aria-live", "polite");
document.body.appendChild(toast);
var toastTimer;

function showToast(text) {
    toast.textContent = text;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
        toast.classList.remove("show");
    }, 2500);
}

document.querySelectorAll("form").forEach(function (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();
        showToast("This is a showcase site, so nothing was sent.");
        form.reset();
    });
});

document.addEventListener("click", function (e) {
    var link = e.target.closest('a[href="#"]');
    // زرار sing in ليه كود قبل كده
    if (!link || link.closest(".singInbtn")) return;
    e.preventDefault();
    showToast("This is a showcase site, so that page does not exist.");
});
