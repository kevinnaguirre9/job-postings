ARG NODE_IMAGE=node:20.15.1-alpine3.20

FROM $NODE_IMAGE AS base
RUN apk --no-cache add dumb-init
RUN mkdir -p /app && chown node:node /app
WORKDIR /app
USER node
RUN mkdir tmp

FROM base AS build
COPY --chown=node:node ./package*.json ./
COPY --chown=node:node . .
RUN npm ci && npm cache clean --force
RUN node ace generate:key
RUN npm run build && npm prune --production

FROM base AS production
ENV PORT=8080
COPY --chown=node:node --from=build /app/node_modules ./node_modules
COPY --chown=node:node --from=build /app/build . 
EXPOSE $PORT
CMD ["dumb-init", "node", "bin/server.js"]