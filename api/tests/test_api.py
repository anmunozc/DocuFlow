
import sys
from pathlib import Path

# Obtener la ruta de api/src
API_SRC = Path(__file__).resolve().parents[1] / "src"

# Incorporar la ruta al sistema de búsqueda de módulos
sys.path.insert(0, str(API_SRC))

from app import app


def test_health():
    client = app.test_client()
    response = client.get("/health")

    assert response.status_code == 200
    assert response.json["status"] == "healthy"


def test_obtener_documentos():
    client = app.test_client()
    response = client.get("/api/documentos")

    assert response.status_code == 200
    assert len(response.json) == 5
    assert response.json[0]["codigo"] == "DOC-001"


def test_obtener_categorias():
    client = app.test_client()
    response = client.get("/api/categorias")

    assert response.status_code == 200
    assert len(response.json) == 5
    assert "Manuales" in response.json
