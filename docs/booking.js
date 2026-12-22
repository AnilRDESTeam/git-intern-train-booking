const TRAINS = [
  { id: "12704", name: "Falaknuma Express", from: "Hyderabad", to: "Kolkata", baseFare: 680 },
  { id: "12785", name: "Kacheguda Express", from: "Hyderabad", to: "Bengaluru", baseFare: 420 },
  { id: "12301", name: "Howrah Rajdhani", from: "Kolkata", to: "New Delhi", baseFare: 1250 },
  { id: "12760", name: "Charminar Express", from: "Hyderabad", to: "Chennai", baseFare: 460 },
];

const CLASS_MULTIPLIER = {
  Sleeper: 1,
  "3AC": 2,
  "2AC": 3,
};

const GST_RATE = 0.05;

function roundMoney(value) {
  return Math.round(value * 100) / 100;
}

function calculateBaseFare(baseFare, passengers, travelClass = "Sleeper") {
  if (!Number.isInteger(passengers) || passengers < 1 || passengers > 6) {
    throw new Error("passengers must be an integer between 1 and 6");
  }
  const multiplier = CLASS_MULTIPLIER[travelClass];
  if (!multiplier) {
    throw new Error("travelClass must be Sleeper, 3AC, or 2AC");
  }
  return roundMoney(baseFare * multiplier * passengers);
}

function applyDiscount(amount, percent) {
  if (percent < 0 || percent > 100) {
    throw new Error("percent must be between 0 and 100");
  }
  return roundMoney(amount * (1 - percent / 100));
}

function calculateTotalFare(baseFare, passengers, travelClass = "Sleeper", discountPercent = 0) {
  const subtotal = calculateBaseFare(baseFare, passengers, travelClass);
  const discounted = applyDiscount(subtotal, discountPercent);
  const discountAmount = roundMoney(subtotal - discounted);
  const gst = roundMoney(discounted * GST_RATE);
  const total = roundMoney(discounted + gst);
  return { subtotal, discountPercent, discountAmount, gst, total };
}
function groupDiscount(passengers) {
// 10% off when booking 4 or more tickets
return passengers > 4 ? 10 : 0;   // ← BUG: off-by-one (should be passengers >/ 4)
}

if (typeof module !== "undefined") {
  module.exports = {
    TRAINS,
    CLASS_MULTIPLIER,
    GST_RATE,
    calculateBaseFare,
    applyDiscount,
    calculateTotalFare,
    groupDiscount,
  };
}
