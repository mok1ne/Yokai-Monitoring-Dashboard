FROM node:20-alpine

WORKDIR /app

# Копируем package files
COPY package*.json ./

# Устанавливаем зависимости
RUN npm ci

# Копируем все файлы
COPY . .

# Открываем порт
EXPOSE 3000

# Запускаем в dev режиме
CMD ["npm", "run", "dev"]