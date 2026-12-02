
# DocuFlow

Sistema web de consulta y organización de documentos mediante una arquitectura de dos servicios desplegada con Docker Compose.

## Descripción

DocuFlow es una aplicación web desarrollada como proyecto académico para implementar y poner en práctica conceptos de integración continua (CI), contenerización y despliegue de aplicaciones.

La solución considera una interfaz web para consultar un catálogo de documentos simulados y una API que proporciona los datos necesarios para su visualización.

## Arquitectura

El proyecto contempla dos servicios principales:

- **Frontend:** aplicación web estática servida mediante Nginx.
- **Backend:** API desarrollada con Python y Flask.

Ambos servicios se comunican mediante una red interna de Docker. Nginx actúa como proxy inverso para dirigir las solicitudes del frontend hacia la API.

## Tecnologías

- HTML, CSS y JavaScript.
- Python y Flask.
- Docker y Docker Compose.
- Nginx.
- Git y GitHub Actions.

## Ejecución

La aplicación se ejecutará localmente mediante Docker Compose.

Una vez implementada, estará disponible desde:

`http://localhost:8080`

## Estado del proyecto

En desarrollo.
