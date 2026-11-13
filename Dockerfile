# Build the static site, then serve it with unprivileged nginx (runs as UID 101 on port 8080).
FROM node:24-alpine AS build
WORKDIR /src
# dev or prod; CI passes prod for the main branch (see src/site.config.ts).
ARG SITE_ENV=dev
ENV ASTRO_TELEMETRY_DISABLED=1 \
    SITE_ENV=$SITE_ENV
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# Refresh the repeater snapshot (the map's fallback and the dots on the /og.png link-preview card). If
# CoreScope can't be reached, the committed snapshot is used.
RUN node scripts/update-repeaters.mjs || echo "CoreScope unreachable: building with the committed snapshot"
RUN npx astro check && npm run build

FROM nginxinc/nginx-unprivileged:1.30-alpine
# Where nginx reaches CoreScope's API (in-cluster), and the public URL the site may frame.
# ANALYTICS_ORIGIN: the self-hosted Umami origin once it exists (e.g. https://stats.example.org), else empty.
ENV CORESCOPE_UPSTREAM=http://corescope.tulsa-mesh.svc.cluster.local:3000 \
    CORESCOPE_PUBLIC_URL=https://corescope.oklahomamesh.org \
    ANALYTICS_ORIGIN=""
COPY nginx/default.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /src/dist /usr/share/nginx/html

# Node.js for the map's companion container, which runs this same image with
#   node /opt/refresh/update-repeaters.mjs   (REFRESH_HOURS, OUT_FILE, CORESCOPE_URL from the pod spec)
# and writes /usr/share/nginx/html/data/repeaters.json into a volume shared with nginx.
USER root
RUN apk add --no-cache nodejs
COPY scripts/update-repeaters.mjs /opt/refresh/update-repeaters.mjs
USER 101
EXPOSE 8080
