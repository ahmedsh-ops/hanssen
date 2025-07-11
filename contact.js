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





document.getElementById('contact-form').addEventListener('submit', function (e) {
    e.preventDefault(); // عشان ميعملش reload للصفحة

    // جَمع البيانات
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    // ارسال البيانات لـ Webhook الخاص بـ n8n
    fetch('https://ahmedhassab.app.n8n.cloud/webhook/send-whatsapp', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json' 
        }, 
        body: JSON.stringify({ 
            name: name,
            email: email,
            message: message
        }) 
    })
        .then(res => {
            if (res.ok) {
                alert("Message sent successfully!");
                // مسح الفورم
                document.getElementById('contact-form').reset();
            } else {
                alert("Error sending message.");
            }
        })
        .catch(err => {
            console.error(err);
            alert("Error connecting to server.");
        });
});