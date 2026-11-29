# Build context is the REPO ROOT (decisions/0008):  docker build -f backend/Dockerfile .
# Layout inside the build stage mirrors the repo (/app/backend, /app/frontend) so relative imports resolve.

# ---- Build stage ----
FROM node:20-alpine AS build
WORKDIR /app/backend
COPY backend/package.json backend/package-lock.json ./
RUN npm ci
COPY backend/ ./
# Shared contract + curation imported from the frontend (P2-03 onwards):
COPY frontend/src/services/projects/ /app/frontend/src/services/projects/
COPY frontend/src/config/ /app/frontend/src/config/
RUN npm run build

# ---- Runtime stage ----
FROM node:20-alpine
ENV NODE_ENV=production PORT=3000
WORKDIR /app
COPY backend/package.json backend/package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force
COPY --from=build /app/backend/dist ./dist
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s CMD wget -qO- http://127.0.0.1:3000/api/health || exit 1
CMD ["node", "dist/server.js"]
