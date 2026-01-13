FROM node:20-alpine
WORKDIR /app
COPY index.js .
ENV APP_VERSION=1.0.0
EXPOSE 8080
CMD ["node", "index.js"]
