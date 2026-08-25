FROM node:22-alpine as build

WORKDIR /frontend

COPY package*.json ./

RUN npm install

COPY . .

RUN npm run build

FROM node:22-alpine as production

WORKDIR /frontend

COPY --from=build /frontend/package*.json ./
COPY --from=build /frontend/node_modules ./node_modules
COPY --from=build /frontend/.next ./.next
COPY --from=build /frontend/public ./public

EXPOSE 3000

CMD ["npm", "start"]


# COPY . .

# RUN npm install

# RUN npm run build

# EXPOSE 3000

# CMD ["npm", "start"]
