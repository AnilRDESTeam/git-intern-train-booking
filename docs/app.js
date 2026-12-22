(function () {
  const routeSelect = document.getElementById("route");
  const classSelect = document.getElementById("travel-class");
  const passengersInput = document.getElementById("passengers");
  const dateInput = document.getElementById("journey-date");
  const nameInput = document.getElementById("passenger-name");
  const form = document.getElementById("booking-form");
  const errorBox = document.getElementById("form-error");
  const previewAmount = document.getElementById("preview-amount");
  const previewDiscount = document.getElementById("preview-discount");
  const ticketSection = document.getElementById("ticket-card");

  function formatINR(amount) {
    return "₹" + Number(amount).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }

  function getSelectedTrain() {
    return TRAINS.find((t) => t.id === routeSelect.value) || TRAINS[0];
  }

  function getGroupDiscountPercent(passengers) {
    return typeof groupDiscount === "function" ? groupDiscount(passengers) : 0;
  }

  function generatePNR() {
    const digits = Math.floor(100000 + Math.random() * 900000);
    return "PNR-" + digits;
  }

  function populateRoutes() {
    TRAINS.forEach((train) => {
      const option = document.createElement("option");
      option.value = train.id;
      option.textContent = `${train.from} → ${train.to} | ${train.name} (${train.id})`;
      routeSelect.appendChild(option);
    });
  }

  function setDefaultDate() {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const iso = tomorrow.toISOString().split("T")[0];
    dateInput.min = iso;
    dateInput.value = iso;
  }

  function updateFarePreview() {
    errorBox.hidden = true;
    const train = getSelectedTrain();
    const travelClass = classSelect.value;
    const passengers = Number.parseInt(passengersInput.value, 10);

    try {
      const discountPct = getGroupDiscountPercent(passengers);
      const fare = calculateTotalFare(train.baseFare, passengers, travelClass, discountPct);
      previewAmount.textContent = formatINR(fare.total);

      if (fare.discountPercent > 0) {
        previewDiscount.textContent = `Group Discount (${fare.discountPercent}% off) applied!`;
        previewDiscount.hidden = false;
      } else {
        previewDiscount.hidden = true;
      }
    } catch (err) {
      previewAmount.textContent = "—";
      previewDiscount.hidden = true;
    }
  }

  function renderTicket(train, passengerName, journeyDate, travelClass, passengers, fare) {
    document.getElementById("t-pnr").textContent = generatePNR();
    document.getElementById("t-train").textContent = `${train.name} (${train.id})`;
    document.getElementById("t-route").textContent = `${train.from} → ${train.to}`;
    document.getElementById("t-passenger").textContent = passengerName;
    document.getElementById("t-date").textContent = journeyDate;
    document.getElementById("t-class").textContent = `${travelClass} × ${passengers}`;
    document.getElementById("t-subtotal").textContent = formatINR(fare.subtotal);

    const discountRow = document.getElementById("t-discount-row");
    if (fare.discountPercent > 0) {
      document.getElementById("t-discount-label").textContent = `Group Discount (${fare.discountPercent}%)`;
      document.getElementById("t-discount").textContent = "-" + formatINR(fare.discountAmount);
      discountRow.hidden = false;
    } else {
      discountRow.hidden = true;
    }

    document.getElementById("t-gst").textContent = formatINR(fare.gst);
    document.getElementById("t-total").textContent = formatINR(fare.total);
    ticketSection.hidden = false;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    errorBox.hidden = true;

    const passengerName = nameInput.value.trim();
    if (!passengerName) {
      errorBox.textContent = "Please enter the primary passenger name.";
      errorBox.hidden = false;
      return;
    }

    const train = getSelectedTrain();
    const travelClass = classSelect.value;
    const passengers = Number.parseInt(passengersInput.value, 10);
    const journeyDate = dateInput.value;

    try {
      const discountPct = getGroupDiscountPercent(passengers);
      const fare = calculateTotalFare(train.baseFare, passengers, travelClass, discountPct);
      renderTicket(train, passengerName, journeyDate, travelClass, passengers, fare);
    } catch (err) {
      errorBox.textContent = err.message;
      errorBox.hidden = false;
    }
  });

  populateRoutes();
  setDefaultDate();
  updateFarePreview();

  routeSelect.addEventListener("change", updateFarePreview);
  classSelect.addEventListener("change", updateFarePreview);
  passengersInput.addEventListener("input", updateFarePreview);
})();
