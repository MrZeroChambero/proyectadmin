# Etapa 1: Build
FROM node:22-alpine AS builder

WORKDIR /app

# Copiar archivos de dependencias
COPY package*.json ./

# Instalar TODAS las dependencias (incluye devDependencies necesarias para build)
RUN npm ci && npm cache clean --force

# Copiar el resto del código fuente
COPY . .

# Ejecutar el build de Vite
RUN npm run build

# Etapa 2: Servidor estático con nginx
FROM nginx:alpine

# Copiar los archivos construidos al directorio estándar de nginx
COPY --from=builder /app/dist /usr/share/nginx/html

# Exponer el puerto 80 (nginx escucha ahí)
EXPOSE 80

# Iniciar nginx
CMD ["nginx", "-g", "daemon off;"]