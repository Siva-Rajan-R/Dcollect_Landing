FROM node:22-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

ARG NEXT_PUBLIC_APP_URL=https://dcollect.debuggerstechnologies.com
ARG NEXT_PUBLIC_API_URL=https://api.dcollect.debuggerstechnologies.com/api/v1
ENV NEXT_PUBLIC_API_URL=
ENV NEXT_PUBLIC_APP_URL=

RUN npm run build

FROM node:22-alpine AS runner

WORKDIR /app

ARG PORT
ENV NODE_ENV=production \
    HOSTNAME=0.0.0.0 \
    BUILD_PORT=$PORT

COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

CMD ["sh", "-c", "export PORT=\"${PORT:-$BUILD_PORT}\"; if [ -z \"$PORT\" ]; then echo 'Error: PORT must be assigned via runtime env (-e PORT=...) or build arg (--build-arg PORT=...).' >&2; exit 1; fi; exec node server.js"]
