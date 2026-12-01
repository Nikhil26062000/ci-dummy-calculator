import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { add, subtract, multiply } from "./Math.js";

describe("Calculator Math Functions", () => {
  it("adds two numbers correctly", () => {
    assert.equal(add(2, 3), 5);
  });

  it("subtracts two numbers correctly", () => {
    assert.equal(subtract(10, 4), 6);
  });
  it("multiplies two numbers correctly", () => {
    assert.equal(multiply(2, 3), 6);
  });
 
});
