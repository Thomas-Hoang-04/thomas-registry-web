# syntax=docker/dockerfile:1
# Built on the target platform, so native modules traced into the standalone output match arm64.
FROM node:24-alpine AS build
WORKDIR /app
RUN corepack enable
# Only files every checkout has: Yarn 4 comes from corepack (packageManager); .yarnrc.yml sets nodeLinker: node-modules and the global cache
COPY package.json yarn.lock .yarnrc.yml ./
RUN yarn install --immutable
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN yarn build && mkdir -p public   # public/ is optional in Next.js; the runtime stage copies it

FROM node:24-alpine AS run
# The server runs without npm and Yarn
RUN apk upgrade --no-cache && rm -r /usr/local/lib/node_modules /opt/yarn-*
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0
COPY --from=build --chown=1001:1001 /app/.next/standalone ./
COPY --from=build --chown=1001:1001 /app/.next/static ./.next/static
COPY --from=build --chown=1001:1001 /app/public ./public
USER 1001
EXPOSE 3000
CMD ["node", "server.js"]
