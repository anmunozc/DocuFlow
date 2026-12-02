
FROM python:3.12-slim

# Definir el directorio de trabajo
WORKDIR /app

# Copiar e instalar las dependencias
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copiar el código de la API
COPY src/ ./src/

# Puerto interno de la API
EXPOSE 5000

# Ejecutar la aplicación mediante Gunicorn
CMD ["gunicorn", "--bind", "0.0.0.0:5000", "src.app:app"]
