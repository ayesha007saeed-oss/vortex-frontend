# 1. Node.js ka official image use karein
FROM node:18

# 2. Container ke andar app ka folder banana
WORKDIR /app

# 3. Dependencies copy aur install karna
COPY package*.json ./
RUN npm install

# 4. Baqi saara backend code copy karna
COPY . .

# 5. Hugging Face ka port expose karna
EXPOSE 7860
ENV PORT=7860

# 6. Server start karne ki command
CMD ["node", "server.js"]