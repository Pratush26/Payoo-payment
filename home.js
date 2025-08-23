let sections = document.querySelectorAll("#container>section");
let btns = document.querySelectorAll("#menu-buttons>button");
let navIcon = document.querySelector("nav>div>img");

sections.forEach(s => s.style.display = "none");
sections[0].style.display = "block";

btns.forEach((btn, index) => {
    btn.addEventListener("click", () => {
        btns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        sections.forEach(s => s.style.display = "none");
        sections[index+1].style.display = "block";
        console.log("Clicked index:", index); // 0,1,2,...
    });
});

navIcon.addEventListener("click", () => {
    btns.forEach(b => b.classList.remove("active"));
    sections.forEach(s => s.style.display = "none");
    sections[0].style.display = "block";
});

