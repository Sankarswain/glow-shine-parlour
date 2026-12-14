// HTML elements ko pakadna (Select karna)
const bookingForm = document.getElementById('bookingForm');
const confirmationBox = document.getElementById('confirmationBox');
const confirmDetails = document.getElementById('confirmDetails');
const whatsappBtn = document.getElementById('whatsappBtn');
const bookingList = document.getElementById('bookingList');

// Aaj ki date se purani date select na ho sake
const dateInput = document.getElementById('bookDate');
const today = new Date().toISOString().split('T')[0];
dateInput.setAttribute('min', today);

// Page khulne par purani saved bookings dikhana
let savedBookings = JSON.parse(localStorage.getItem('parlourBookings')) || [];
renderBookings();

// Form submit hone par kya hoga
bookingForm.addEventListener('submit', function(event) {
  event.preventDefault(); // Page ko refresh hone se rokna

  // User ka bhara hua data lena
  const name = document.getElementById('custName').value;
  const phone = document.getElementById('custPhone').value;
  const service = document.getElementById('serviceSelect').value;
  const date = document.getElementById('bookDate').value;
  const time = document.getElementById('bookTime').value;

  // Nayi booking ka object banana
  const newBooking = { name, phone, service, date, time };
  savedBookings.push(newBooking);

  // Browser ki memory (localStorage) mein save karna
  localStorage.setItem('parlourBookings', JSON.stringify(savedBookings));

  // Screen par confirmation slip dikhana
  confirmDetails.innerHTML = `
    <strong>Naam:</strong> ${name} (${phone})<br>
    <strong>Service:</strong> ${service}<br>
    <strong>Date & Time:</strong> ${date} at ${time}
  `;
  confirmationBox.classList.remove('hidden');

  // WhatsApp par bhejne ke liye link banana (Apna number 919876543210 ki jagah daal sakte hain)
  const msg = `Namaste Glow & Shine Parlour! Mujhe appointment book karna hai:%0A*Naam:* ${name}%0A*Phone:* ${phone}%0A*Service:* ${service}%0A*Date:* ${date}%0A*Time:* ${time}`;
  whatsappBtn.href = `https://wa.me/916359033426?text=${msg}`;

  // List update karna aur form khaali karna
  renderBookings();
  bookingForm.reset();
});

// Saved bookings ko list mein dikhane ka function
function renderBookings() {
  if (savedBookings.length === 0) {
    bookingList.innerHTML = '<li class="empty-msg">Abhi tak koi booking nahi hai.</li>';
    return;
  }

  bookingList.innerHTML = '';
  savedBookings.forEach(function(item) {
    const li = document.createElement('li');
    li.innerHTML = `<strong>${item.name}</strong> - ${item.service}<br><small>Date: ${item.date} | Time: ${item.time}</small>`;
    bookingList.appendChild(li);
  });
}
