# ---- Build stage ----
FROM node:20-alpine AS build
WORKDIR /app

# Build-time data source switch (decisions/0004): github (Phase 1) | api (Phase 2+)
ARG VITE_DATA_SOURCE=github
ENV VITE_DATA_SOURCE=$VITE_DATA_SOURCE

COPY package.json package-lock.json* ./
# Uses `npm ci` when a lockfile exists, otherwise `npm install` (see task P1-14).
RUN if [ -f package-lock.json ]; then npm ci; else npm install; fi

COPY . .
RUN npm run build

# ---- Serve stage ----
FROM nginx:1.27-alpine
COPY nginx/default.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://127.0.0.1/healthz || exit 1
