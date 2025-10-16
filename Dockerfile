# Use Node.js base image
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Copy backend files
COPY backend/package*.json ./backend/
RUN cd backend && npm install

COPY backend ./backend
COPY frontend ./frontend

# Set working directory to backend
WORKDIR /app/backend

# Expose port
EXPOSE 3000

# Start server
CMD ["npm", "start"]
