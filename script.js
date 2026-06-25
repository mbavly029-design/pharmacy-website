// حالة الصيدلية
function checkPharmacyStatus() {
    const status = document.getElementById("pharmacy-status");
    const now = new Date();
    const h = now.getHours();
    const m = now.getMinutes();

    let isOpen = false;

    // من 8 صباحًا إلى 11:59 مساءً
    if (h >= 8 && h < 24) {
        isOpen = true;
    }

    // من 12:00 إلى 1:30 بعد منتصف الليل
    if (h === 0 || (h === 1 && m <= 30)) {
        isOpen = true;
    }

    // قبل 8 صباحًا
    if (h < 8 && h > 1) {
        isOpen = false;
    }

    if (isOpen) {
        status.textContent = "🟢 الصيدلية مفتوحة الآن";
        status.className = "open";
    } else {
        status.textContent = "🔴 الصيدلية مغلقة حاليًا";
        status.className = "closed";
    }
}

// Dark Mode
const darkBtn = document.getElementById("darkToggle");
darkBtn.onclick = () => {
    document.body.classList.toggle("dark");
};

// تشغيل
checkPharmacyStatus();
setInterval(checkPharmacyStatus, 60000);