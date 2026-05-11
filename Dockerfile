# Build stage
FROM node:20-alpine AS builder

WORKDIR /app

# Copiar dependencias y bloquear versiones
COPY package*.json ./

# Instalar dependencias limpias
RUN npm ci

# Copiar el resto del proyecto y construir
COPY . ./
RUN npm run build

# Production stage
FROM nginx:stable-alpine

COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
