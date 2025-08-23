// utility functions
let selector = function(identifier) {
    return document.querySelector(identifier);
}

let allSelector = function(identifier) {
    return document.querySelectorAll(identifier);
}

let getValue = function(identifier) {
    return document.querySelector(identifier).value;
}


// Menubar functions
let sections = allSelector("#container>section");
let btns = allSelector("#menu-buttons>button");
let navIcon = selector("nav>div>img");

sections.forEach(s => s.style.display = "none");
sections[0].style.display = "block";

btns.forEach((btn, index) => {
    btn.addEventListener("click", () => {
        btns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        sections.forEach(s => s.style.display = "none");
        sections[index+1].style.display = "block";
        console.log("Clicked index:", index);
    });
});

navIcon.addEventListener("click", () => {
    btns.forEach(b => b.classList.remove("active"));
    sections.forEach(s => s.style.display = "none");
    sections[0].style.display = "block";
});




// Balance handler functions

//-- Add money section
selector("#addMoney button").addEventListener("click", (e) => {
    e.preventDefault();
    let bank = getValue("#addMoney select");
    let accountNo = getValue("#bankAccountNumber");
    let amount = parseFloat(getValue("#addMoneyAmount"));
    let pin = getValue("#addMoneyPin");

    if (bank !== "Select Bank" && accountNo.length >= 4 && amount > 0 && pin.length === 4) {
        let balanceText = selector("#balance").innerText.trim();
        let currentBalance = parseFloat(balanceText.replace(/[^0-9.-]/g, "")) || 0;
        currentBalance += amount;
        selector("#balance").innerText = currentBalance.toFixed(2);
        alert(`Successfully added $${amount} to your balance.`);
        selector("#addMoney form").reset();
    } else {
        alert("Please fill all the fields correctly.");
    }
});

