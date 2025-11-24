import { execSync } from "node:child_process";
import type { Server } from "node:http";
import { before, beforeEach, after, type TestContext } from "node:test";
import { app } from "../../src/app.ts";
import { prisma } from "../../src/models/index.ts";

// Serveur de test Node.js (HTTP)
let server: Server;

// Fonction utilitaire pour l'attente asynchrone (compatible Node.js/Windows)
const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// == AVANT tous les tests ===
before(async () => { // Rendu ASYNCHRONE pour utiliser await
    console.log("Starting DB container...");

    // Tente de supprimer l'ancien conteneur.
    // Utilisation de try/catch pour gérer l'erreur si le conteneur n'existe pas (plus simple que les redirections Bash sous Windows).
    try {
        execSync(`docker rm -f blablabooktest`, { stdio: 'ignore' });
    } catch (e) {
        // Ignore l'erreur si le conteneur n'était pas démarré
    }

    // Créer un conteneur Postgres dédié aux tests
    // Utilise le shell par défaut de Node.js
    execSync(
      `docker run -d --name blablabooktest -p ${process.env.POSTGRES_PORT}:5432 -e POSTGRES_USER=${process.env.POSTGRES_USER} -e POSTGRES_PASSWORD=${process.env.POSTGRES_PASSWORD} -e POSTGRES_DB=${process.env.POSTGRES_DB} postgres:17`
    );

    // Attendre 3 secondes de manière native (corrige l'erreur 'sleep' et donne le temps à la DB de démarrer)
    console.log("Waiting 3 seconds for DB to start...");
    await wait(3000);

    // Lancer les migrations sur la BDD de test
    console.log("Applying Prisma migrations...");
    execSync(`npx prisma migrate deploy`); // Pas besoin d'options shell ici

    // Lancer le serveur de test
    server = app.listen(process.env.PORT);
});

// === ENTRE chaque test ===
beforeEach(async (t) => {
    // Vider le contenu des tables
    await truncateTables();

    (t as TestContext).mock.method(console, "info", () => {});
});

// === APRES tous les tests ===
after(async () => {
    // Eteindre le serveur HTTP
    if (server) { // Vérifie que le serveur a été initialisé
        server.close();
    }

    // Déconnecter Node de la BDD
    await prisma.$disconnect();

    // Supprimer la BDD de test
    execSync(`docker rm -f blablabooktest`);
});


async function truncateTables() {
    // Requête PostgreSQL pour vider toutes les tables
    await prisma.$executeRawUnsafe(`
        DO $$ DECLARE
          r RECORD;
        BEGIN
          FOR r IN (SELECT tablename FROM pg_tables WHERE schemaname = 'public') LOOP
            EXECUTE 'TRUNCATE TABLE "' || r.tablename || '" RESTART IDENTITY CASCADE';
          END LOOP;
        END $$;
    `);
};