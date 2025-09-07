# Syntax=docker/dockerfile:1
FROM node:20-alpine

WORKDIR /app

# Install dependencies first (leverage docker layer caching)
COPY package*.json ./
RUN npm ci --omit=dev || npm install --omit=dev

# Copy the rest of the app
COPY . .

# Build if TypeScript is detected


# Railway provides PORT env var
ENV NODE_ENV=production

EXPOSE 8080
# Use provided PORT or default 8080
ENV PORT=${PORT:-8080}

CMD ["sh", "-c", "npm run start"]
