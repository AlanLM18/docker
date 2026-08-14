# ---------- Etapa 1: build de React/Vite ----------
FROM node:20-alpine AS build

WORKDIR /app

# Instala dependencias
COPY package*.json ./
RUN npm ci

# Copia el código fuente
COPY . .

# Genera el build de producción
RUN npm run build

# ---------- Etapa 2: servir con Nginx ----------
FROM nginx:alpine

# Vite genera la carpeta dist
COPY --from=build /app/dist /usr/share/nginx/html

# Configuración de Nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

HEALTHCHECK --interval=15s --timeout=5s --start-period=15s --retries=5 \
  CMD wget -qO- http://localhost:80 || exit 1