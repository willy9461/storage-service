FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY src/ ./src/
RUN mkdir -p uploads
EXPOSE 3004
CMD ["node", "src/app.js"]
