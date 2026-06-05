function showTab(tabId, event) {
    let forms = document.querySelectorAll(".form");
    let tabs = document.querySelectorAll(".tab");

    forms.forEach(form => form.classList.remove("active"));
    tabs.forEach(tab => tab.classList.remove("active"));

    document.getElementById(tabId).classList.add("active");
    event.target.classList.add("active");
}

function processPayment(method) {
    let message = document.getElementById("message");

    message.style.color = "#34d399";
    message.innerText = "Processing " + method + " payment...";

    setTimeout(() => {
        message.innerText = method + " Payment Successful ✔";
    }, 1500);
}