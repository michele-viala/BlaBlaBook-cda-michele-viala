import assert from "node:assert";
import { describe, it } from "node:test";
import { prisma } from "../models/index.ts";
import argon2 from "argon2";
import { httpRequester } from "../../test/index.ts";

describe("[POST] /api/auth/register", () => {
    it("should save the user in the database with its password hashed", async () => {
        // ARRANGE
        const USER = {
            username: "Test-username",
            email: "test@test.fr",
            password: "P4ssword!!",
            confirm: "P4ssword!!"
        };
        
        // ACT
        const response = await httpRequester.post("/auth/register", USER);
        
        // ASSERT
        // Vérifier la réponse HTTP
        assert.equal(response.status, 201, "Le statut de la réponse devrait être 201");
        
        // Vérifier que l'utilisateur est bien en base de données
        const userFromDatabase = await prisma.user.findUniqueOrThrow({ 
            where: { email: USER.email } 
        });
        
        assert.ok(userFromDatabase.id, "L'utilisateur devrait avoir un ID");
        assert.equal(userFromDatabase.username, USER.username, "Le nom d'utilisateur ne correspond pas");
        assert.equal(userFromDatabase.email, USER.email, "L'email ne correspond pas");
        
        // Vérifier que le mot de passe est bien haché avec argon2
        assert.match(userFromDatabase.password, /^\$argon2id\$/, "Le mot de passe devrait être haché avec argon2id");
        
        // Vérifier que le hash correspond au mot de passe original
        const isPasswordValid = await argon2.verify(userFromDatabase.password, USER.password);
        assert.ok(
            isPasswordValid,
            "Le mot de passe stocké n'est pas le hachage correct du mot de passe fourni."
        );
    });

    it("should return 422 if passwords don't match", async () => {
        // ARRANGE
        const USER = {
            username: "Test-username",
            email: "test2@test.fr",
            password: "P4ssword!!",
            confirm: "DifferentPassword!!"
        };
        
        // ACT
        const response = await httpRequester.post("/auth/register", USER);
        
        // ASSERT
        assert.equal(response.status, 422, "Le statut devrait être 422 pour des mots de passe différents");
    });

    it("should return 422 if email already exists", async () => {
        // ARRANGE
        const USER = {
            username: "Test-username",
            email: "duplicate@test.fr",
            password: "P4ssword!!",
            confirm: "P4ssword!!"
        };
        
        // Créer un premier utilisateur
        await httpRequester.post("/auth/register", USER);
        
        // ACT - Essayer de créer un deuxième utilisateur avec le même email
        const response = await httpRequester.post("/auth/register", {
            ...USER,
            username: "Different-username"
        });
        
        // ASSERT
        assert.equal(response.status, 422, "Le statut devrait être 422 pour un email déjà existant");
    });

    it("should return 422 for invalid email format", async () => {
        // ARRANGE
        const USER = {
            username: "Test-username",
            email: "invalid-email",
            password: "P4ssword!!",
            confirm: "P4ssword!!"
        };
        
        // ACT
        const response = await httpRequester.post("/auth/register", USER);
        
        // ASSERT
        assert.equal(response.status, 422, "Le statut devrait être 422 pour un email invalide");
    });

    it("should return 422 for weak password", async () => {
        // ARRANGE
        const USER = {
            username: "Test-username",
            email: "weak@test.fr",
            password: "weak",
            confirm: "weak"
        };
        
        // ACT
        const response = await httpRequester.post("/auth/register", USER);
        
        // ASSERT
        assert.equal(response.status, 422, "Le statut devrait être 422 pour un mot de passe faible");
    });
});