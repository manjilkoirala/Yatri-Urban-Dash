FROM node:20-alpine

WORKDIR /app

COPY package.json package-lock.json ./

RUN npm ci --omit=dev --ignore-scripts

# Copy only the built files since we are builing it with stand alone settings, check next.cofig.ts, output: "standalone",
COPY .next/standalone ./
COPY .next/static ./.next/static
COPY public ./public

EXPOSE 3001

CMD ["node", "server.js"]