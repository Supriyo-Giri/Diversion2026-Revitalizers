# Use lightweight Node image
FROM node:20-alpine

# Create app directory
WORKDIR /app

# Copy only package files first (better caching)
COPY package*.json ./

# Install only production dependencies
RUN npm install --omit=dev

# Copy rest of source code
COPY . .

# Expose app port
EXPOSE 3000

# Start app
CMD ["node", "server.js"]