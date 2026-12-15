const bookingForm = document.getElementById("bookingForm");
const confirmationBox = document.getElementById("confirmationBox");
const confirmDetails = document.getElementById("confirmDetails");
const whatsappBtn = document.getElementById("whatsappBtn");
const bookingList = document.getElementById("bookingList");

const dateInput = document.getElementById("bookDate");
const today = new Date().toISOString().split("T")[0];
dateInput.setAttribute("min", today);

let savedBookings = JSON.parse(localStorage.getItem("parlourBookings")) || [];
renderBookings();

bookingForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("custName").value;
    const phone = document.getElementById("custPhone").value;
    const service = document.getElementById("serviceSelect").value;
    const date = document.getElementById("bookDate").value;
    const time = document.getElementById("bookTime").value;

    const newBooking = { name, phone, service, date, time };
    savedBookings.push(newBooking);
    localStorage.setItem("parlourBookings", JSON.stringify(savedBookings));

    confirmDetails.innerHTML = "<strong>Naam:</strong> " + name + " (" + phone + ")<br><strong>Service:</strong> " + service + "<br><strong>Date & Time:</strong> " + date + " at " + time;
    confirmationBox.classList.remove("hidden");

    const waBase = "https://" + "wa.me/" + "916359033426?text=";
    const rawMsg = "Namaste Glow and Shine Parlour! Mujhe appointment book karna hai:\n*Naam:* " + name + "\n*Mobile:* " + phone + "\n*Service:* " + service + "\n*Date:* " + date + "\n*Time:* " + time;
    const fullWaUrl = waBase + encodeURIComponent(rawMsg);

    whatsappBtn.href = fullWaUrl;

    renderBookings();
    bookingForm.reset();

    window.location.href = fullWaUrl;
});

function renderBookings() {
    if (savedBookings.length === 0) {
        bookingList.innerHTML = "<li class=\"empty-msg\">Abhi tak koi booking nahi hai.</li>";
        return;
    }

    bookingList.innerHTML = "";
    savedBookings.forEach(function(item) {
        const li = document.createElement("li");
        li.innerHTML = "<strong>" + item.name + "</strong> - " + item.service + "<br><small>Date: " + item.date + " | Time: " + item.time + "</small>";
        bookingList.appendChild(li);
    });
}
