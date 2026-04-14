FROM node:20-slim

WORKDIR /workspace

RUN corepack enable

COPY package.json pnpm-workspace.yaml tsconfig.base.json .prettierrc.json ./
COPY packages/shared/package.json packages/shared/tsconfig.json packages/shared/eslint.config.js packages/shared/ ./packages/shared/
COPY apps/frontend/package.json apps/frontend/tsconfig.json apps/frontend/eslint.config.js apps/frontend/vite.config.ts apps/frontend/index.html apps/frontend/ ./apps/frontend/

RUN pnpm install -r --frozen-lockfile=false

WORKDIR /workspace/apps/frontend
EXPOSE 5173

CMD ["pnpm", "dev", "--host", "0.0.0.0"]

