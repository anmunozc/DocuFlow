
FROM nginx:alpine

# Copiar los archivos de la aplicación web
COPY src/ /usr/share/nginx/html/

# Incorporar la configuración personalizada de Nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Puerto HTTP del contenedor
EXPOSE 80
