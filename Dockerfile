# Base image Node.js 18 (production)
FROM node:18-alpine

# set working directory
WORKDIR /app

# copy package.json and install dependencies
COPY package*.json ./
RUN npm install --production

# copy remaining code
COPY . .

# Port 3000 expose
EXPOSE 3000

# App start command
CMD ["node", "index.js"]