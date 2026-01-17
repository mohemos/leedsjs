FROM node:22-alpine AS baseimage

WORKDIR /usr/app

# Copy package files first to leverage Docker cache
COPY package*.json ./
COPY .npmrc ./

# Install dependencies
RUN npm install

# Then copy the rest of the files
COPY . .

# Run the build
RUN npm run build

FROM node:22-alpine

WORKDIR /usr/app

# Copy only the necessary files from the build stage
COPY --from=baseimage /usr/app/dist ./dist
COPY --from=baseimage /usr/app/package*.json ./
COPY --from=baseimage /usr/app/.npmrc ./

# Install only production dependencies
RUN npm install --omit=dev

EXPOSE 80

CMD ["npm", "start"]