FROM node:18

WORKDIR /app

COPY package*.json ./
COPY tsconfig.json ./

RUN npm install

COPY src ./src
COPY scripts ./scripts
COPY public ./public
COPY tests ./tests
COPY jest.config.js ./

EXPOSE 3000

CMD ["npm", "run", "dev"]
