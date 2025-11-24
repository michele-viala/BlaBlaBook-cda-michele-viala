import { test } from "node:test";
import assert from "node:assert";
import { registerUserSchema, loginUserSchema, refreshTokenBodySchema } from "./auth_schemas.ts";

test("registerUserSchema should validate correct data", () => {
  const validData = {
    username: "TestUser",
    email: "test@test.com",
    password: "P4ssword!",
    confirmPassword: "P4ssword!"
  };

  const parsed = registerUserSchema.parse(validData);
  assert.equal(parsed.username, validData.username);
  assert.equal(parsed.email, validData.email);
});

test("registerUserSchema should fail if passwords do not match", () => {
  const invalidData = {
    username: "TestUser",
    email: "test@test.com",
    password: "P4ssword!",
    confirmPassword: "WrongPassword"
  };

  const result = registerUserSchema.safeParse(invalidData);
  assert.equal(result.success, false);
  assert.equal(result.error?.issues[0].path[0], "confirmPassword");
  assert.equal(result.error?.issues[0].message, "Les mots de passe ne correspondent pas");
});

test("loginUserSchema should validate correct login data", () => {
  const validData = {
    email: "login@test.com",
    password: "SomePassword123!"
  };
  const parsed = loginUserSchema.parse(validData);
  assert.equal(parsed.email, validData.email);
});

test("refreshTokenBodySchema should validate refresh token", () => {
  const validData = { refreshToken: "abc123" };
  const parsed = refreshTokenBodySchema.parse(validData);
  assert.equal(parsed.refreshToken, validData.refreshToken);
});

test("registerUserSchema should fail on weak password", () => {
  const weakPasswordData = {
    username: "TestUser",
    email: "test@test.com",
    password: "weakpass",
    confirmPassword: "weakpass"
  };

  const result = registerUserSchema.safeParse(weakPasswordData);
  assert.equal(result.success, false);
  
  assert.ok(result.error.issues.length > 0 );
  assert.ok(result.error?.issues.some(e => e.message.includes("Le mot de passe doit contenir")));
});
