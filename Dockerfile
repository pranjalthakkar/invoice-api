FROM node:20-alpine AS builder

# Set working directory
WORKDIR /app

# Install pnpm
RUN npm install -g pnpm

# Copy package files only (to leverage Docker cache)
COPY package*.json pnpm-lock.yaml ./

# Install dependencies
RUN pnpm install

# Copy the rest of the code
COPY . .

# Build the app
RUN pnpm run build

# Production image
FROM node:20-alpine AS production
WORKDIR /app

RUN npm install -g pnpm

# Copy only needed files
COPY package*.json pnpm-lock.yaml ./
RUN pnpm install --prod

COPY --from=builder /app/dist ./dist

CMD ["node", "dist/main.js"]
