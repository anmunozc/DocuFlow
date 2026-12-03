
# DocuFlow

Sistema web de consulta y organización de documentos mediante una arquitectura de dos servicios desplegada con Docker Compose.

## 1. Descripción del proyecto

DocuFlow es una aplicación web desarrollada como proyecto académico para implementar y poner en práctica conceptos de integración continua (CI), contenerización y despliegue de aplicaciones.

La solución permite consultar un catálogo de documentos simulados mediante una interfaz web que obtiene la información desde una API REST.

El proyecto utiliza una arquitectura de dos servicios: un frontend servido mediante Nginx y un backend desarrollado con Python y Flask. Ambos se comunican a través de una red interna de Docker Compose.

**Estado del proyecto:** versión funcional de demostración académica.

**Importante:** el catálogo utiliza datos simulados y no almacena ni gestiona documentación real.

## 2. Arquitectura y tecnologías

### Servicios

- **Frontend:** aplicación web estática desarrollada con HTML, CSS y JavaScript, servida mediante Nginx.
- **Backend:** API REST desarrollada con Python y Flask, ejecutada mediante Gunicorn.
- **Proxy inverso:** Nginx redirige las solicitudes hacia la API utilizando el nombre del servicio `api`.
- **Red interna:** Docker Compose crea una red de tipo bridge para permitir la comunicación entre los servicios.

### Tecnologías utilizadas

- HTML5, CSS3 y JavaScript.
- Python 3.12 y Flask.
- Gunicorn.
- Docker y Docker Compose.
- Nginx Alpine.
- Git y GitHub.
- GitHub Actions.
- Pytest.

## 3. Requisitos previos

Para ejecutar el proyecto se necesita:

- Git.
- Docker Desktop con el motor de contenedores Linux habilitado.
- Docker Compose integrado en Docker Desktop.
- Conexión a Internet para descargar las imágenes y dependencias necesarias durante la primera ejecución.

Para ejecutar las pruebas de la API directamente en el entorno local también se requiere Python 3.12 o compatible con las dependencias del proyecto.

## 4. Instalación y configuración

### 4.1. Obtener el repositorio

Clonar el proyecto desde GitHub:

```bash
git clone https://github.com/anmunozc/DocuFlow.git
cd DocuFlow
```

### 4.2. Configurar las variables de entorno

El proyecto incluye un archivo `.env.example` que contiene las variables de configuración de referencia.

Crear una copia local:

```bash
cp .env.example .env
```

Las variables disponibles son:

| Variable | Valor de referencia | Descripción |
|---|---|---|
| APP_NAME | DocuFlow | Nombre de la aplicación |
| APP_ENV | development | Entorno de ejecución |

Docker Compose utiliza estas variables mediante interpolación de configuración. Si no se proporciona un archivo .env, se aplican los valores predeterminados definidos en compose.yaml.

El archivo `.env` es local y no debe publicarse en el repositorio.

## 5. Ejecución de la aplicación

Desde la carpeta raíz del proyecto, ejecutar:

```bash
docker compose up -d --build
```

Este comando construye las imágenes de los servicios y levanta los contenedores en segundo plano.

La aplicación estará disponible en:

http://localhost:8080

La API utiliza el puerto interno 5000 y no lo publica directamente en el equipo anfitrión. Las solicitudes se realizan a través del proxy inverso de Nginx.

### Detener la aplicación

Para detener y eliminar los contenedores y la red del entorno:

```bash
docker compose down
```

## 6. Pruebas y verificación

### 6.1. Verificar la configuración

```bash
docker compose config --quiet
```

Este comando permite validar la configuración de Docker Compose.

### 6.2. Comprobar el estado de los servicios

```bash
docker compose ps
```

Los servicios `api` y `frontend` deben alcanzar el estado `healthy`.

### 6.3. Verificar la disponibilidad de la aplicación

Abrir en el navegador:

http://localhost:8080

La interfaz debe mostrar el catálogo de documentos y el estado de conexión con la API.

### 6.4. Verificar los endpoints

La aplicación dispone de los siguientes endpoints:

| Endpoint | Función |
|---|---|
| `/health` | Comprueba el estado de la API. |
| `/api/documentos` | Obtiene el catálogo de documentos. |
| `/api/categorias` | Obtiene las categorías disponibles. |

Se pueden verificar desde la terminal:

```bash
curl http://localhost:8080/health
curl http://localhost:8080/api/documentos
curl http://localhost:8080/api/categorias
```

Las solicitudes se reciben en Nginx y se redirigen hacia la API mediante la red interna de Docker Compose.

### 6.5. Ejecutar las pruebas automatizadas

Las pruebas de la API utilizan Pytest.

Para ejecutarlas directamente en un entorno local con Python:

```bash
python -m pip install -r api/requirements.txt
python -m pytest api/tests/ -v
```

Las pruebas verifican:

- La respuesta del endpoint de salud.
- La consulta del catálogo de documentos.
- La obtención de las categorías disponibles.

### 6.6. Revisar los registros de ejecución

Para consultar los registros de cada servicio:

```bash
docker compose logs api
docker compose logs frontend
```

Los registros permiten revisar el inicio de los servicios y las solicitudes atendidas durante la ejecución.

## 7. Integración continua y verificación automatizada del despliegue

El proyecto incorpora un flujo de integración continua definido en:

`.github/workflows/ci-pipeline.yml`

El pipeline se ejecuta ante eventos de `push` y `pull_request` dirigidos a la rama `main`.

Las etapas principales son:

1. Descargar el código del repositorio.
2. Configurar Python 3.12.
3. Instalar las dependencias.
4. Ejecutar las pruebas automatizadas con Pytest.
5. Validar la configuración de Docker Compose.
6. Construir las imágenes de Docker.
7. Levantar los servicios y esperar sus healthchecks.
8. Verificar la disponibilidad de la API y del catálogo de documentos.
9. Consultar el estado de los contenedores.
10. Detener el entorno al finalizar.

## 8. Medidas de seguridad y protección de información

Durante el desarrollo se incorporaron medidas para evitar la publicación accidental de configuraciones locales o información sensible.

### Archivo .env.example

Se utiliza como plantilla de configuración. Contiene nombres de variables y valores de referencia, pero no credenciales reales.

### Archivo .gitignore

Se incorporaron reglas para excluir:

- `.env`
- `.env.local`
- `.env.*.local`
- Entornos virtuales de Python.
- Archivos temporales, registros y caché.
- Configuraciones locales de herramientas de desarrollo.

### Protección de información

El archivo `.env` se mantiene fuera del seguimiento de Git, mientras que `.env.example` se incorpora al repositorio para facilitar la configuración de otros entornos.

Además, la aplicación utiliza información documental simulada, evitando exponer datos reales o información institucional.

Como buena práctica para futuras versiones, las credenciales y otros valores sensibles deberán gestionarse mediante mecanismos seguros, como los secretos de GitHub Actions, sin incorporarlos directamente al código fuente ni al repositorio.

## 9. Análisis de resultados

La implementación de DocuFlow permitió integrar una interfaz web y una API mediante contenedores independientes, facilitando su construcción, ejecución y administración.

Las pruebas realizadas permitieron comprobar el funcionamiento de los servicios, la disponibilidad de los endpoints, la comunicación mediante la red interna de Docker Compose y la correcta visualización de la información en el frontend.

También se implementó un pipeline de integración continua que automatiza las pruebas, la validación de la configuración y la construcción y verificación del despliegue.

En términos generales, los resultados muestran que la contenerización y la automatización permiten disponer de un entorno reproducible y facilitan la detección temprana de errores durante el desarrollo.

## 10. Mejoras futuras

Aunque la solución cumple con el alcance definido para el proyecto académico, se identifican oportunidades de mejora:

- **Automatización:** ampliar el pipeline para incorporar análisis estático de código y escaneo de vulnerabilidades de las imágenes Docker.
- **Seguridad:** implementar gestión centralizada de secretos, revisión de dependencias y políticas de actualización de imágenes.
- **Configuración:** separar los parámetros de desarrollo, pruebas y producción mediante configuraciones específicas para cada entorno.
- **Integración:** incorporar una base de datos persistente para reemplazar los datos simulados y permitir la administración de documentos.
- **Despliegue:** evaluar la publicación automatizada de imágenes en un registro de contenedores y su posterior despliegue en un entorno controlado.
- **Monitoreo:** incorporar herramientas de seguimiento, métricas y alertas para facilitar la supervisión de los servicios.

Estas mejoras permitirían evolucionar DocuFlow hacia una solución más completa, segura y preparada para un entorno de uso real.

## 11. Conclusión

El desarrollo de DocuFlow permitió aplicar conceptos de DevOps mediante la integración de control de versiones, contenerización, pruebas automatizadas e integración continua.

La solución implementada demuestra cómo Docker Compose facilita la coordinación de servicios independientes y cómo GitHub Actions permite automatizar etapas relevantes del ciclo de desarrollo.

El proyecto constituye una base funcional para futuras mejoras, manteniendo una estructura modular que facilita su mantenimiento y evolución.
