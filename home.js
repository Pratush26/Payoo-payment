// utility functions
let selector = function (identifier) {
    return document.querySelector(identifier);
}

let allSelector = function (identifier) {
    return document.querySelectorAll(identifier);
}

let getValue = function (identifier) {
    return document.querySelector(identifier).value;
}

let sections = allSelector("#container>section");
let trxContainer = sections[6].children[1];
let transactionHistory = function (img, desc, title) {
    trxContainer.innerHTML += `<span
                        class="bg-white rounded-lg shadow-md/30 shadow-gray-600 flex items-center justify-around px-2 py-4">
                        <section class="flex items-center justify-between gap-3">
                            <img src="./assets/${img}.png" alt="trasaction details image">
                            <span>
                                <h2 class="font-bold text-lg">${title}</h2>
                                <small>${new Date().toLocaleString()}</small>
                                <p class="font-semibold"><small>${desc}</small></p>
                            </span>
                        </section>
                        <i class="fa-solid fa-ellipsis-vertical"></i>
                    </span>`;
}
console.log(new Date(Date.now().toLocaleString()));
// Menubar functions
let btns = allSelector("#menu-buttons>button");
let navIcon = selector("nav>div>img");

sections.forEach(s => s.style.display = "none");
sections[0].style.display = "block";

btns.forEach((btn, index) => {
    btn.addEventListener("click", () => {
        btns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        sections.forEach(s => s.style.display = "none");
        sections[index + 1].style.display = "block";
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

    if (bank !== "Select Bank" && accountNo.length >= 11 && amount > 0 && pin.length === 4) {
        let balanceText = selector("#balance").innerText.trim();
        let currentBalance = parseFloat(balanceText.replace(/[^0-9.-]/g, "")) || 0;
        currentBalance += amount;
        selector("#balance").innerText = currentBalance.toFixed(2);
        alert(`Successfully added $${amount} to your balance.`);
        transactionHistory("wallet1", `+$${amount}`, "Money Added");
        selector("#addMoney form").reset();
    } else {
        alert("Please fill all the fields correctly.");
    }
});

//-- Cash Out section
selector("#cashOut button").addEventListener("click", (e) => {
    e.preventDefault();
    let accountNo = getValue("#AgentNumber");
    let amount = parseFloat(getValue("#cashOutAmount"));
    let pin = getValue("#cashOutPin");

    if (accountNo.length >= 11 && amount > 0 && pin.length === 4) {
        let balanceText = selector("#balance").innerText.trim();
        let currentBalance = parseFloat(balanceText.replace(/[^0-9.-]/g, "")) || 0;
        currentBalance -= amount;
        selector("#balance").innerText = currentBalance.toFixed(2);
        alert(`Successfully cash out $${amount} from your account.`);
        transactionHistory("send1", `-$${amount}`, "Cash Out");
        selector("#cashOut form").reset();
    } else {
        alert("Please fill all the fields correctly.");
    }
});

//-- Transfer money section
selector("#transferMoney button").addEventListener("click", (e) => {
    e.preventDefault();
    let accountNo = getValue("#userAccountNumber");
    let amount = parseFloat(getValue("#transferMoneyAmount"));
    let pin = getValue("#transferMoneyPin");

    if (accountNo.length >= 11 && amount > 0 && pin.length === 4) {
        let balanceText = selector("#balance").innerText.trim();
        let currentBalance = parseFloat(balanceText.replace(/[^0-9.-]/g, "")) || 0;
        currentBalance -= amount;
        selector("#balance").innerText = currentBalance.toFixed(2);
        alert(`Successfully transfered $${amount} from your account.`);
        transactionHistory("money1", `-$${amount}`, "Money transfered");
            selector("#transferMoney form").reset();
    } else {
        alert("Please fill all the fields correctly.");
    }
});

//-- Bonus section
selector("#getBonus button").addEventListener("click", (e) => {
    e.preventDefault();
    let pin = getValue("#coupon");

    if (pin.length === 4) {
        let balanceText = selector("#balance").innerText.trim();
        let currentBalance = parseFloat(balanceText.replace(/[^0-9.-]/g, "")) || 0;
        currentBalance += 40;
        selector("#balance").innerText = currentBalance.toFixed(2);
        alert(`You have got $${40}`);
        transactionHistory("bonus1", `+$${40}`, "Got Bonus");
        selector("#getBonus form").reset();
    } else {
        alert("Please fill all the fields correctly.");
    }
});

//-- Pay Bill section
selector("#payBill button").addEventListener("click", (e) => {
    e.preventDefault();
    let bank = getValue("#payBill select");
    let accountNo = getValue("#billerAccountNumber");
    let amount = parseFloat(getValue("#payBillAmount"));
    let pin = getValue("#payBillPin");

    if (bank !== "Select Bank" && accountNo.length >= 11 && amount > 0 && pin.length === 4) {
        let balanceText = selector("#balance").innerText.trim();
        let currentBalance = parseFloat(balanceText.replace(/[^0-9.-]/g, "")) || 0;
        currentBalance -= amount;
        selector("#balance").innerText = currentBalance.toFixed(2);
        alert(`Successfully paid $${amount}`);
        transactionHistory("purse1", `-$${amount}`, "Bill paid");
            selector("#payBill form").reset();
    } else {
        alert("Please fill all the fields correctly.");
    }
});