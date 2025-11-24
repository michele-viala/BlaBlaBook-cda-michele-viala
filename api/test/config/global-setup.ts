import { execSync } from "node:child_process";
import type { Server } from "node:http";
import { before, beforeEach, after, type TestContext } from "node:test";
import { app } from "../../src/app.ts";
import { prisma } from "../../src/models/index.ts";

// Serveur de test Node.js (HTTP)
let server: Server;


// == AVANT tous les tests ===
before(() => {
  // (Hack) S'assurer qu'aucune BDD de test n'est préalablement lancé
  execSync(`docker rm -f blablabooktest 2>/dev/null || true`);  // Note : '2>/dev/null' permet de ne rien écrire en console.

  // Créer un conteneur Postgres dédié aux tests
  // Note : 'execSync' permet d'exécuter une commande 'bash' depuis Node.js (on parle de "child process")
  execSync(
    `docker run -d --name blablabooktest -p ${process.env.POSTGRES_PORT}:5432 -e POSTGRES_USER=${process.env.POSTGRES_USER} -e POSTGRES_PASSWORD=${process.env.POSTGRES_PASSWORD} -e POSTGRES_DB=${process.env.POSTGRES_DB} postgres:17`,
  );

  // Attendre une petite seconde pour s'assurer qu'elle tourne bien
  execSync(`sleep 3`);

  // Lancer les migrations sur la BDD de test
  // Note : les variables d'environnement (chargés via --env-file flag) sont passé au child process (execSync) par héritage 
  execSync(`npx prisma migrate deploy`);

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
  server.close();

  // Déconnecter Node de la BDD
  await prisma.$disconnect();

  // Supprimer la BDD de test
  execSync(`docker rm -f blablabooktest`);
});


async function truncateTables() {
  // https://stackoverflow.com/questions/3327312/how-can-i-drop-all-the-tables-in-a-postgresql-database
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