// ==============================
// AEROVIA TRAVEL & TOURISM
// ==============================

// القائمة في الجوال
const menu = document.querySelector(".menu");
const nav = document.querySelector("nav");

if (menu && nav) {
    menu.addEventListener("click", () => {
        nav.classList.toggle("show");
    });
}

// إغلاق القائمة عند الضغط على أي رابط

document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("show");

    });

});


// تأثير ظهور العناصر عند النزول

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("active");

        }

    });

},{threshold:0.2});


document.querySelectorAll("section").forEach(section => {
    if (section.id !== "destinations") {
        section.classList.add("hidden");
        observer.observe(section);
    }
});

// زر الرجوع إلى أعلى الصفحة

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});

backToTop.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


if (backToTop) {

    window.addEventListener("scroll", function () {

        if (window.pageYOffset > 300) {

            backToTop.style.display = "flex";

        } else {

            backToTop.style.display = "none";

        }

    });

    backToTop.onclick = function () {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    };

}
document.getElementById("contactForm").addEventListener("submit",function(e){

e.preventDefault();

const name=document.getElementById("name").value;
const phone=document.getElementById("phone").value;
const email=document.getElementById("email").value;
const destination=document.getElementById("destination").value;
const message=document.getElementById("message").value;

const whatsapp="967781280018";

const text=`✈️ *طلب جديد من موقع AEROVIA*

👤 الاسم :
${name}

📞 الهاتف :
${phone}

📧 البريد الإلكتروني :
${email}

🌍 الوجهة :
${destination}

📝 الرسالة :
${message}

-------------------------
AEROVIA TRAVEL & TOURISM`;

window.location.href =
`https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`;

});