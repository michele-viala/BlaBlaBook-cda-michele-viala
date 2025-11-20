FROM node:24-alpine AS frontend_builder

# 1. Dossier de travail
WORKDIR /app

# 2. Copier les fichiers npm du client
COPY client/package*.json ./client/

# 3. Installer les dépendances du client
WORKDIR /app/client
RUN npm ci || npm install

# 4. Copier le reste du code du client
COPY client/. .

# 5. Déclarer une variable d'API pour Vite
ARG VITE_BASE_API_URL
ENV VITE_BASE_API_URL=${VITE_BASE_API_URL}

# 6. Build du frontend
RUN npm run build

FROM nginx:alpine AS production_server

# Nettoyer le HTML par défaut
RUN rm -rf /usr/share/nginx/html/*

# Copier le build Vite dans le dossier servi par Nginx
COPY --from=frontend_builder /app/client/dist /usr/share/nginx/html


EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
