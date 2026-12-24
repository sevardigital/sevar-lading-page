# Builds the static site and serves it with nginx, without root, on port 8080.
FROM node:24-alpine AS build
WORKDIR /site
COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts --no-audit --no-fund
COPY . .
# Public values, both optional. Without the first the form opens WhatsApp;
# without the second there is no analytics and no cookie banner.
ARG VITE_LEADS_ENDPOINT=
ARG VITE_GA4_ID=
ENV VITE_LEADS_ENDPOINT=$VITE_LEADS_ENDPOINT VITE_GA4_ID=$VITE_GA4_ID
RUN npm run build

FROM nginxinc/nginx-unprivileged:stable-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /site/dist /usr/share/nginx/html
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD ["wget", "-q", "-O", "/dev/null", "http://127.0.0.1:8080/"]
