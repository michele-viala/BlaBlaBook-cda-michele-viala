FROM node:24-alpine

WORKDIR /app/api

# 1. Copier les fichiers npm de l'API
COPY api/package*.json ./

# 2. Installer les dépendances
RUN npm ci || npm install

# 3. Copier tout le code de l'API (y compris prisma/schema.prisma)
COPY api/. .

# 4. Générer le client Prisma pour l'OS du conteneur
RUN npx prisma generate

# 5. Builder le TypeScript
RUN npm run build

# 6. Exposer le port
EXPOSE 3000

# 7. Démarrer l'API
CMD ["npm", "run", "start"]
