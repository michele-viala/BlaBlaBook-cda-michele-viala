import assert from "node:assert";
import { describe, it } from "node:test";
import { prisma } from "../models/index.ts";
import argon2 from "argon2";
import { httpRequester } from "../../test/index.ts";

describe("[POST] /api/auth/register", () => {
    it("should save the user in the database with its password hashed", async () => {
        //ARRANGE
        const USER = {
            username: "Test-username",
            email: "test@test.fr",
            password: "P4ssword!!",
            confirmPassword: "P4ssword!!"
        };

        //ACT
        const response = await httpRequester.post("/auth/register", USER); // <-- Capture de la réponse

        //ASSERT
        const userFromDatabase = await prisma.user.findUniqueOrThrow({ where: { email: USER.email } });
        assert.ok(userFromDatabase.id);
        assert.equal(userFromDatabase.username, USER.username);
        assert.equal(userFromDatabase.email, USER.email);
        assert.ok(
            await argon2.verify(userFromDatabase.password, USER.password),
            "Le mot de passe stocké n'est pas le hachage correct du mot de passe fourni."
        );

        // La ligne suivante vérifie juste que le hachage est présent et n'est pas le mot de passe en clair
        assert.match(userFromDatabase.password, /\$/);
    });

    it("should not register the user if the email is already taken", async () => {
    // ARRANGE
    const USER = {
      username: "Test-username",
      email: "test@oclock.io",
      password: "P4$$Mundo42",
      confirmPassword: "P4$$Mundo42"
    };
    await prisma.user.create({ data: {
      username: "Already existing user",
      email: USER.email,
      password: "1234"
    } });

    // ACT
    const { status } = await httpRequester.post("/auth/register", USER);

    // ASSERT
    assert.equal(status, 409);
  });
});

