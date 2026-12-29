FROM node:22-slim

WORKDIR /app

RUN npm install -g pnpm@12.8.1

COPY . .

RUN pnpm install --frozen-lockfile

EXPOSE 3000

CMD ["pnpm", "--filter", "@engine/frontend", "dev"]