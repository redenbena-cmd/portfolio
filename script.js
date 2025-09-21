
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});


const sections = document.querySelectorAll("main section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 70;
    const sectionHeight = section.clientHeight;
    if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});


const cvLink = document.querySelector('nav a[href*="canva.com"]');

if (cvLink) {
  cvLink.addEventListener("click", function (e) {
    e.preventDefault();


    const popup = document.createElement("div");
    popup.textContent = "Opening my CV...";
    popup.style.position = "fixed";
    popup.style.top = "50%";
    popup.style.left = "50%";
    popup.style.transform = "translate(-50%, -50%)";
    popup.style.background = "#ff6f61";
    popup.style.color = "white";
    popup.style.padding = "20px 30px";
    popup.style.borderRadius = "15px";
    popup.style.fontSize = "1.2rem";
    popup.style.fontWeight = "700";
    popup.style.boxShadow = "0 5px 15px rgba(0,0,0,0.3)";
    popup.style.zIndex = "9999";
    document.body.appendChild(popup);

    
    setTimeout(() => {
      popup.remove();
      window.open(cvLink.href, "_blank");
    }, 1500);
  });
}
