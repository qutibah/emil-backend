# Step 1: Use Node.js LTS version
FROM node:20-alpine AS builder

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy the rest of the source code
COPY . .

# Build the TypeScript app
RUN npm run build

# Step 2: Create a smaller production image
FROM node:20-alpine

WORKDIR /app

# Copy only necessary files from builder
COPY package*.json ./   
RUN npm ci --only=production

COPY --from=builder /app/dist ./dist

# Expose backend port
EXPOSE 3000

# Start the backend
CMD ["node", "dist/main.js"]