FROM python:3.12-slim

# Definir el directorio de trabajo
WORKDIR /app

# Copiar e instalar las dependencias
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copiar el código de la API
COPY src/ ./src/

# Puerto interno de Flask
EXPOSE 5000

# Iniciar la aplicación
CMD ["python", "src/app.py"]