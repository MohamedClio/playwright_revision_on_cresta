# Use official Playwright image as a base
FROM mcr.microsoft.com/playwright:v1.55.0-jammy

# Set workind directory
WORKDIR /app

# Copy package files first to leverage Docker cache
COPY package*.json ./

# Install npm dependencies
RUN npm install

# Copy project files
COPY . .

# Set environment variables
ENV CI=true

# No entrypoint.sh needed - simple approach
CMD ["npx", "playwright", "test"]