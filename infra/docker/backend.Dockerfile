FROM node:20-slim

WORKDIR /workspace

RUN corepack enable

COPY package.json pnpm-workspace.yaml tsconfig.base.json .prettierrc.json ./
COPY packages/shared/package.json packages/shared/tsconfig.json packages/shared/eslint.config.js packages/shared/ ./packages/shared/
COPY apps/backend/package.json apps/backend/tsconfig.json apps/backend/eslint.config.js apps/backend/.env.example apps/backend/ ./apps/backend/

RUN pnpm install -r --frozen-lockfile=false

WORKDIR /workspace/apps/backend
EXPOSE 4000

CMD ["pnpm", "dev"]

