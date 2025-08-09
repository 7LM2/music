FROM node:18-bullseye
WORKDIR /usr/src/app
COPY package*.json ./
RUN npm ci --production
COPY . .
RUN apt-get update && apt-get install -y ffmpeg || true
CMD ["node", "index.js"]
