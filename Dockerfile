# Descargar node para docker (dependiendo de que version queramos usar podemos modificar esto)
# copiamos el package.json y package-lock.json para instalar las dependencias
# se copia tambien la carpeta publica y corre rl programa en el puerto 3000

#para correr todo esto en la terminal de docker ya en la carpeta del proyecto ponemos
# docker compose up --build
# y construira y se levantara solo creando la imagen y el contenedor

FROM node:24-alpine

WORKDIR /app

COPY /public ./public
COPY package*.json ./

RUN npm install

COPY . .    

EXPOSE 3000

CMD ["npm","run","dev"]