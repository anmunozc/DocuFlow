
// Elementos de la interfaz
const apiIndicator = document.getElementById("api-indicator");
const apiStatus = document.getElementById("api-status");
const documentCount = document.getElementById("document-count");
const documentsContainer = document.getElementById("documents-container");
const categoryFilter = document.getElementById("category-filter");
const searchInput = document.getElementById("search-input");
const emptyMessage = document.getElementById("empty-message");

// Datos recibidos desde la API
let documentos = [];

// Comprobar disponibilidad de la API
async function verificarAPI() {
    try {
        const response = await fetch("/health");

        if (!response.ok) {
            throw new Error("La API no está disponible");
        }

        const data = await response.json();

        apiIndicator.classList.add("online");
        apiIndicator.classList.remove("offline");
        apiStatus.textContent = `Conectado: ${data.service}`;

    } catch (error) {
        apiIndicator.classList.add("offline");
        apiIndicator.classList.remove("online");
        apiStatus.textContent = "No se pudo establecer conexión con la API.";
        console.error("Error de conexión:", error);
    }
}

// Obtener documentos desde la API
async function cargarDocumentos() {
    try {
        const response = await fetch("/api/documentos");

        if (!response.ok) {
            throw new Error("No fue posible cargar los documentos");
        }

        documentos = await response.json();

        mostrarDocumentos(documentos);
        documentCount.textContent =
            `${documentos.length} documentos disponibles`;

    } catch (error) {
        documentsContainer.innerHTML =
            '<p class="loading-message">No fue posible cargar el catálogo.</p>';

        documentCount.textContent = "Error al cargar los documentos";

        console.error("Error al obtener documentos:", error);
    }
}

// Obtener categorías desde la API
async function cargarCategorias() {
    try {
        const response = await fetch("/api/categorias");

        if (!response.ok) {
            throw new Error("No fue posible cargar las categorías");
        }

        const categorias = await response.json();

        categorias.forEach(categoria => {
            const option = document.createElement("option");
            option.value = categoria;
            option.textContent = categoria;
            categoryFilter.appendChild(option);
        });

    } catch (error) {
        console.error("Error al obtener categorías:", error);
    }
}

// Mostrar documentos en pantalla
function mostrarDocumentos(lista) {
    documentsContainer.innerHTML = "";

    emptyMessage.classList.toggle("hidden", lista.length > 0);

    lista.forEach(documento => {
        const card = document.createElement("article");
        card.className = "document-card";

        const code = document.createElement("span");
        code.className = "document-code";
        code.textContent = documento.codigo;

        const title = document.createElement("h3");
        title.textContent = documento.nombre;

        const category = document.createElement("span");
        category.className = "document-category";
        category.textContent = documento.categoria;

        const description = document.createElement("p");
        description.className = "document-description";
        description.textContent = documento.descripcion;

        const status = document.createElement("p");
        status.className = "document-status";
        status.textContent = documento.estado;

        card.append(code, title, category, description, status);
        documentsContainer.appendChild(card);
    });
}

// Aplicar búsqueda y filtro por categoría
function filtrarDocumentos() {
    const texto = searchInput.value.trim().toLowerCase();
    const categoriaSeleccionada = categoryFilter.value;

    const resultados = documentos.filter(documento => {
        const coincideNombre =
            documento.nombre.toLowerCase().includes(texto);

        const coincideCategoria =
            !categoriaSeleccionada ||
            documento.categoria === categoriaSeleccionada;

        return coincideNombre && coincideCategoria;
    });

    mostrarDocumentos(resultados);

    documentCount.textContent =
        `${resultados.length} de ${documentos.length} documentos`;
}

// Eventos de búsqueda y filtrado
searchInput.addEventListener("input", filtrarDocumentos);
categoryFilter.addEventListener("change", filtrarDocumentos);

// Inicializar aplicación
async function iniciarAplicacion() {
    await verificarAPI();
    await cargarDocumentos();
    await cargarCategorias();
}

iniciarAplicacion();
