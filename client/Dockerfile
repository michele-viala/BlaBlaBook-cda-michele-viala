FROM node:24-alpine AS frontend_builder

WORKDIR /app

# Copie le package.json d'abord pour le cache
COPY client/package*.json ./
RUN npm ci || npm install

# Copie tout le projet
COPY . .

WORKDIR /app/client

ARG VITE_BASE_API_URL
ENV VITE_BASE_API_URL=${VITE_BASE_API_URL}

RUN npm run build

FROM nginx:alpine AS production_server
RUN rm -rf /usr/share/nginx/html/*
COPY --from=frontend_builder /app/client/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]



