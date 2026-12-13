const bookingKey = "geekGamesRoomBookings";
const bookingForm = document.querySelector("#booking-form");
const bookingStatus = document.querySelector("#booking-status");
const bookingSubmit = document.querySelector("#booking-submit");
const daySelect = document.querySelector("#day");
const timeSelect = document.querySelector("#time-slot");
// Get bookings that were saved before
const savedBookings = localStorage.getItem(bookingKey);
let bookings = savedBookings ? JSON.parse(savedBookings) : [];

// Save the list back to the browser
function saveBookings(newBookings) {
  localStorage.setItem(bookingKey, JSON.stringify(newBookings));
  bookings = newBookings;
}

// Find a booking for this day and time
function getBooking(day, time) {
  return bookings.find(function (booking) {
    return booking.day === day && booking.slot === time;
  });
}

// Show which times are booked on the schedule
function showSchedule() {
  const cells = document.querySelectorAll("#booking-schedule td[data-day]");

  cells.forEach(function (cell) {
    const booking = getBooking(cell.dataset.day, cell.dataset.slot);
    cell.textContent = "";

    if (booking) {
      cell.textContent = "Booked: " + booking.name + " ";

      const cancelButton = document.createElement("button");
      cancelButton.type = "button";
      cancelButton.className = "booking-cancel";
      cancelButton.textContent = "Cancel";
      cancelButton.setAttribute("aria-label", "Cancel booking for " + booking.name);
      cancelButton.addEventListener("click", function () {
        const newBookings = bookings.filter(function (savedBooking) {
          return savedBooking.day !== cell.dataset.day ||
            savedBooking.slot !== cell.dataset.slot;
        });

        saveBookings(newBookings);
        showSchedule();
        checkAvailability();
        bookingStatus.textContent = "Booking cancelled.";
      });

      cell.appendChild(cancelButton);
    } else {
      cell.textContent = "Available";
    }
  });
}

// Check if the selected time is still free
function checkAvailability() {
  if (!daySelect.value || !timeSelect.value) {
    bookingSubmit.disabled = false;
    bookingStatus.textContent = "Select a day and time to check availability.";
    return;
  }

  const booking = getBooking(daySelect.value, timeSelect.value);

  if (booking) {
    bookingSubmit.disabled = true;
    bookingStatus.textContent = "That time is already booked in this browser.";
  } else {
    bookingSubmit.disabled = false;
    bookingStatus.textContent = "This time is available in this browser.";
  }
}

function validateBooking() {
  const name = document.querySelector("#name");
  const email = document.querySelector("#email");
  const phone = document.querySelector("#phone");

  if (!name.value.trim()) {
    bookingStatus.textContent = "Please enter your name.";
    name.focus();
    return false;
  }

  if (!email.value.trim() || !email.checkValidity()) {
    bookingStatus.textContent = "Please enter a valid email address.";
    email.focus();
    return false;
  }

  if (!phone.value.trim() || !phone.checkValidity()) {
    bookingStatus.textContent = "Please enter your phone number.";
    phone.focus();
    return false;
  }

  if (!daySelect.value) {
    bookingStatus.textContent = "Please choose a day.";
    daySelect.focus();
    return false;
  }

  if (!timeSelect.value) {
    bookingStatus.textContent = "Please choose a time.";
    timeSelect.focus();
    return false;
  }

  return true;
}

daySelect.addEventListener("change", checkAvailability);
timeSelect.addEventListener("change", checkAvailability);

// Save a new booking when the form is sent
bookingForm.addEventListener("submit", function (event) {
  event.preventDefault();

  if (!validateBooking()) {
    return;
  }

  const day = daySelect.value;
  const time = timeSelect.value;

  if (getBooking(day, time)) {
    checkAvailability();
    return;
  }

  const newBooking = {
    name: document.querySelector("#name").value.trim(),
    email: document.querySelector("#email").value.trim(),
    phone: document.querySelector("#phone").value.trim(),
    day: day,
    slot: time
  };

  saveBookings(bookings.concat(newBooking));
  showSchedule();
  bookingForm.reset();
  bookingStatus.textContent = "Booking saved in this browser.";
  alert("Thank you for your booking!");
});

showSchedule();
