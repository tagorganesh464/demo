# Build stage
FROM node:18 AS build

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Serve stage with Nginx
FROM nginx:alpine

# Copy build output to Nginx's public folder
COPY --from=build /app/build /usr/share/nginx/html

# Add custom Nginx config for React routing
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]