const test = require("node:test");
const assert = require("node:assert/strict");
const {
  calculateBaseFare,
  applyDiscount,
  calculateTotalFare,
  groupDiscount,
} = require("../docs/booking.js");

test("calculates base fare for Sleeper and 3AC", () => {
  assert.equal(calculateBaseFare(500, 2, "Sleeper"), 1000);
  assert.equal(calculateBaseFare(500, 2, "3AC"), 2000);
});

test("rejects invalid passenger count", () => {
  assert.throws(() => calculateBaseFare(500, 0, "Sleeper"), /between 1 and 6/);
  assert.throws(() => calculateBaseFare(500, 7, "Sleeper"), /between 1 and 6/);
});

test("applies percentage discount and rejects out-of-range values", () => {
  assert.equal(applyDiscount(1000, 10), 900);
  assert.throws(() => applyDiscount(1000, 150), /between 0 and 100/);
});

test("calculates total fare including 5% GST", () => {
  const result = calculateTotalFare(500, 2, "Sleeper", 0);
  assert.equal(result.subtotal, 1000);
  assert.equal(result.gst, 50);
  assert.equal(result.total, 1050);
});

test("gives 10% group discount for 4 or more passengers", () => {
  assert.equal(groupDiscount(4), 10);
});
test("gives no group discount for fewer than 4 passengers", () => {
  assert.equal(groupDiscount(3), 0);
});
