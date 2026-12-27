FROM nginx:alpine

# Copy nginx template that binds dynamically to Railway's $PORT
COPY nginx.conf.template /etc/nginx/templates/default.conf.template

# Copy static website files
COPY index.html styles.css app.js three-scene.js /usr/share/nginx/html/
COPY assets /usr/share/nginx/html/assets

ENV PORT=8080
EXPOSE 8080
