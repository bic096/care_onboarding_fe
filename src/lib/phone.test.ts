import assert from "node:assert/strict";
import test from "node:test";
import { phoneDigits, phoneToInternational, validPhone } from "./phone";

test("phone entry keeps only digits and caps input at fifteen", () => {
  assert.equal(phoneDigits("90abc 000-00000"), "9000000000");
  assert.equal(phoneDigits("12345678901234567"), "123456789012345");
  assert.equal(phoneDigits("abc"), "");
});

test("phone validation uses the selected country's national number length", () => {
  for (const number of ["", "91234567", "9123456789", "+249912345678"]) {
    assert.equal(validPhone({ country: "SD", number }), false);
    assert.throws(() => phoneToInternational({ country: "SD", number }), /valid phone number/);
  }
  assert.equal(validPhone({ country: "SD", number: "912345678" }), true);
  assert.equal(validPhone({ country: "IN", number: "9000000" }), false);
  assert.equal(validPhone({ country: "IN", number: "9000000000" }), true);
});

test("international payload uses the selected country calling code", () => {
  assert.equal(phoneToInternational({ country: "SD", number: "912345678" }), "+249912345678");
  assert.equal(phoneToInternational({ country: "IN", number: "9000000000" }), "+919000000000");
  assert.equal(phoneToInternational({ country: "GB", number: "7700900123" }), "+447700900123");
  assert.equal(phoneToInternational({ country: "US", number: "2025550123" }), "+12025550123");
});
