# Multi-stage para imagen mínima (buenas prácticas de seguridad)
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .

FROM node:20-alpine
# Usuario no-root: reduce superficie de ataque (lo valida Trivy/Sonar)
RUN addgroup -S app && adduser -S app -G app
WORKDIR /app
COPY --from=build /app .
USER app
EXPOSE 8080
CMD ["node", "src/index.js"]
