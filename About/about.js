function toggleTheme() {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

window.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark');
    }
});




window.addEventListener("DOMContentLoaded", () => {
    // Fade-in عند فتح الصفحة
    document.body.classList.add("fade-in");

    // Fade-out عند الضغط على اللينكات
    document.querySelectorAll(".transition-link").forEach(link => {
        link.addEventListener("click", function (e) {
            e.preventDefault();
            const href = this.getAttribute("href");

            document.body.classList.remove("fade-in");
            document.body.classList.add("fade-out");

            setTimeout(() => {
                window.location.href = href;
            }, 500);
        });
    });
});

let menuList = document.getElementById("menu")
menuList.style.maxHeight = "0px";

function toggleMenu() {
    if (menuList.style.maxHeight == "0px") {
        menuList.style.maxHeight = "400px";
    } else {
        menuList.style.maxHeight = "0px";
    }
}

const dot = document.getElementById("dot");

window.addEventListener("mousemove", function (event) {
    const x = event.clientX;
    const y = event.clientY;
    dot.style.transform = `translate(${x - 6}px, ${y - 6}px)`; // -6 علشان النقطة تبقى وسط المؤشر
});
