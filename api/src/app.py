
from flask import Flask, jsonify

app = Flask(__name__)

# Datos simulados del catálogo documental
documentos = [
    {
        "codigo": "DOC-001",
        "nombre": "Procedimiento de atención",
        "categoria": "Procedimientos",
        "descripcion": "Documento sobre el procedimiento de atención.",
        "estado": "Vigente"
    },
    {
        "codigo": "DOC-002",
        "nombre": "Manual de usuario",
        "categoria": "Manuales",
        "descripcion": "Guía general para usuarios del sistema.",
        "estado": "Vigente"
    },
    {
        "codigo": "DOC-003",
        "nombre": "Protocolo de respaldo",
        "categoria": "Protocolos",
        "descripcion": "Lineamientos para realizar respaldos.",
        "estado": "Vigente"
    },
    {
        "codigo": "DOC-004",
        "nombre": "Formulario de solicitud",
        "categoria": "Formularios",
        "descripcion": "Formulario para registrar solicitudes.",
        "estado": "Vigente"
    },
    {
        "codigo": "DOC-005",
        "nombre": "Instructivo de acceso",
        "categoria": "Instructivos",
        "descripcion": "Instrucciones generales de acceso.",
        "estado": "Vigente"
    }
]


@app.route("/health", methods=["GET"])
def health():
    return jsonify({
        "status": "healthy",
        "service": "DocuFlow API"
    }), 200


@app.route("/api/documentos", methods=["GET"])
def obtener_documentos():
    return jsonify(documentos), 200


@app.route("/api/categorias", methods=["GET"])
def obtener_categorias():
    categorias = sorted(set(
        documento["categoria"] for documento in documentos
    ))
    return jsonify(categorias), 200


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)