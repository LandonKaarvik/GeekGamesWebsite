(() => {
  const bookingStorageKey = "geekGamesRoomBookings";
  const timeSlots = {
    morning: "8:30 AM - 11:30 AM",
    midday: "11:30 AM - 1:00 PM",
    afternoon: "1:00 PM - 4:00 PM"
  };
  const bookingForm = document.querySelector("#booking-form");

  if (bookingForm) {
    const bookingStatus = document.querySelector("#booking-status");
    const bookingSubmit = document.querySelector("#booking-submit");
    const daySelect = document.querySelector("#day");
    const timeSelect = document.querySelector("#time-slot");

    class BookingStorageError extends Error {}

    function loadBookings() {
      let storedBookings;

      try {
        const savedBookings = window.localStorage.getItem(bookingStorageKey);
        storedBookings = savedBookings ? JSON.parse(savedBookings) : [];
      } catch (error) {
        if (error instanceof DOMException) {
          throw new BookingStorageError("Browser storage is unavailable. Enable local storage to use bookings.");
        }
        if (error instanceof SyntaxError) {
          throw new BookingStorageError("Saved booking data is invalid. Clear this site's saved data to continue.");
        }
        throw error;
      }

      if (!Array.isArray(storedBookings) || storedBookings.some(function (booking) {
        return !booking || typeof booking.day !== "string" || !timeSlots[booking.slot] ||
          typeof booking.name !== "string" || typeof booking.email !== "string" ||
          typeof booking.phone !== "string";
      })) {
        throw new BookingStorageError("Saved booking data is invalid. Clear this site's saved data to continue.");
      }

      return storedBookings;
    }

    function saveBookings(bookings) {
      try {
        window.localStorage.setItem(bookingStorageKey, JSON.stringify(bookings));
      } catch (error) {
        if (error instanceof DOMException) {
          throw new BookingStorageError("Could not save this booking. Check that browser storage is enabled.");
        }
        throw error;
      }
    }

    let bookings;

    try {
      bookings = loadBookings();
    } catch (error) {
      if (!(error instanceof BookingStorageError)) {
        throw error;
      }
      bookingStatus.textContent = error.message;
      bookingSubmit.disabled = true;
      return;
    }

    function getBooking(day, slot) {
      return bookings.find(function (booking) {
        return booking.day === day && booking.slot === slot;
      });
    }

    function renderSchedule() {
      document.querySelectorAll("#booking-schedule td[data-day]").forEach(function (cell) {
        const booking = getBooking(cell.dataset.day, cell.dataset.slot);
        cell.replaceChildren();

        if (!booking) {
          cell.textContent = "Available";
          return;
        }

        const label = document.createElement("span");
        label.textContent = "Booked: " + booking.name;
        cell.appendChild(label);

        const cancelButton = document.createElement("button");
        cancelButton.type = "button";
        cancelButton.className = "booking-cancel";
        cancelButton.textContent = "Cancel";
        cancelButton.setAttribute("aria-label", "Cancel " + cell.dataset.day + " " + timeSlots[cell.dataset.slot] + " booking");
        cancelButton.addEventListener("click", function () {
          const updatedBookings = bookings.filter(function (savedBooking) {
            return savedBooking.day !== cell.dataset.day || savedBooking.slot !== cell.dataset.slot;
          });

          try {
            saveBookings(updatedBookings);
          } catch (error) {
            if (!(error instanceof BookingStorageError)) {
              throw error;
            }
            bookingStatus.textContent = error.message;
            return;
          }

          bookings = updatedBookings;
          renderSchedule();
          updateAvailability();
          bookingStatus.textContent = "Booking cancelled.";
        });
        cell.appendChild(cancelButton);
      });
    }

    function updateAvailability() {
      const day = daySelect.value;
      const slot = timeSelect.value;

      if (!day || !slot) {
        bookingSubmit.disabled = false;
        bookingStatus.textContent = "Select a day and time to check availability.";
        return;
      }

      const booking = getBooking(day, slot);
      bookingSubmit.disabled = Boolean(booking);
      bookingStatus.textContent = booking
        ? "That time is already booked in this browser."
        : "This time is available in this browser.";
    }

    daySelect.addEventListener("change", updateAvailability);
    timeSelect.addEventListener("change", updateAvailability);
    bookingForm.addEventListener("submit", function (event) {
      event.preventDefault();

      if (!bookingForm.reportValidity()) {
        return;
      }

      const formData = new FormData(bookingForm);
      const day = formData.get("day");
      const slot = formData.get("time-slot");

      if (getBooking(day, slot)) {
        updateAvailability();
        return;
      }

      const newBooking = {
        name: formData.get("name").trim(),
        email: formData.get("email").trim(),
        phone: formData.get("phone").trim(),
        day: day,
        slot: slot
      };
      const updatedBookings = bookings.concat(newBooking);

      try {
        saveBookings(updatedBookings);
      } catch (error) {
        if (!(error instanceof BookingStorageError)) {
          throw error;
        }
        bookingStatus.textContent = error.message;
        return;
      }

      bookings = updatedBookings;
      renderSchedule();
      bookingForm.reset();
      updateAvailability();
      bookingStatus.textContent = "Booking saved in this browser.";
    });

    renderSchedule();
  }
})();
