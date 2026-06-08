// uiController.js
// Este módulo se encarga de:
// - Renderizar los componentes visuales (tarjetas, mensajes vacíos, alertas).
// - Conectar eventos de la interfaz (botones, formularios, filtros).
// - Mantener la vista sincronizada con los datos que provienen de apiService.

(function (window, document) {
  "use strict";

  // ---------------------------------------------------------------------------
  // Selectores que reutilizaremos a lo largo del módulo.
  // ---------------------------------------------------------------------------
  var navbarContainer = document.getElementById("navbar-container");
  var footerContainer = document.getElementById("footer-container");
  var loginSection = document.getElementById("login-section");
  var appSection = document.getElementById("app-section");

  var loginForm = document.getElementById("login-form");
  var loginUserInput = document.getElementById("login-username");
  var loginPasswordInput = document.getElementById("login-password");
  var loginError = document.getElementById("login-error");
  var sidebarUserName = document.getElementById("sidebar-username");
  var logoutButton = document.getElementById("sidebar-logout");
  var itemsContainer = document.getElementById("items-container");
  var emptyState = document.getElementById("empty-state");
  var alertContainer = document.getElementById("alert-container");
  var filterStatusSelect = document.getElementById("filter-status");

  var itemForm = document.getElementById("item-form");
  var itemIdInput = document.getElementById("item-id");
  var itemTitleInput = document.getElementById("item-title");
  var itemDescriptionInput = document.getElementById("item-description");
  var itemStatusSelect = document.getElementById("item-status");
  var submitButton = document.getElementById("submit-button");
  var submitButtonText = document.getElementById("submit-button-text");
  var cancelEditButton = document.getElementById("cancel-edit-button");

  // Estado interno simple para guardar los items actuales en memoria.
  // Esto evita llamar constantemente a LocalStorage.
  var currentItems = [];

  // ---------------------------------------------------------------------------
  // Gestión de layout autenticado / no autenticado
  // ---------------------------------------------------------------------------
  function showAppLayout(user) {
    if (loginSection) {
      loginSection.classList.add("d-none");
    }
    if (appSection) {
      appSection.classList.remove("d-none");
    }
    if (sidebarUserName && user && user.username) {
      sidebarUserName.textContent = user.username;
    }
    if (loginError) {
      loginError.classList.add("d-none");
    }
  }

  function showLoginLayout() {
    if (appSection) {
      appSection.classList.add("d-none");
    }
    if (loginSection) {
      loginSection.classList.remove("d-none");
    }
    if (loginForm) {
      loginForm.reset();
    }
    if (loginError) {
      loginError.classList.add("d-none");
    }
  }

  // ---------------------------------------------------------------------------
  // Carga de componentes HTML (navbar y footer) desde la carpeta /components.
  // Esto imita un sistema muy sencillo de "componentes" reutilizables.
  // ---------------------------------------------------------------------------
  function loadComponent(url, containerElement) {
    fetch(url)
      .then(function (response) {
        return response.text();
      })
      .then(function (html) {
        containerElement.innerHTML = html;

        // Después de insertar el navbar, conectamos event listeners propios.
        if (url.indexOf("navbar.html") !== -1) {
          attachNavbarEvents();
        }
      })
      .catch(function (error) {
        console.error("No se pudo cargar el componente:", url, error);
      });
  }

  function attachNavbarEvents() {
    var refreshLink = document.getElementById("navbar-refresh-items");
    if (refreshLink) {
      refreshLink.addEventListener("click", function (event) {
        event.preventDefault();
        // Disparamos un evento personalizado para que app.js se encargue de recargar.
        var customEvent = new CustomEvent("app:refresh-items");
        window.dispatchEvent(customEvent);
      });
    }
  }

  // ---------------------------------------------------------------------------
  // Gestión de alertas Bootstrap para feedback al usuario.
  // ---------------------------------------------------------------------------
  function showAlert(message, type) {
    // type puede ser: 'success', 'danger', 'warning', 'info'
    var wrapper = document.createElement("div");
    wrapper.className =
      "alert alert-" +
      type +
      " alert-dismissible fade show small mt-2";
    wrapper.setAttribute("role", "alert");
    wrapper.textContent = message;

    var closeButton = document.createElement("button");
    closeButton.type = "button";
    closeButton.className = "btn-close";
    closeButton.setAttribute("data-bs-dismiss", "alert");
    closeButton.setAttribute("aria-label", "Cerrar alerta");

    wrapper.appendChild(closeButton);
    alertContainer.appendChild(wrapper);
  }

  // ---------------------------------------------------------------------------
  // Gestión básica de login: se emiten eventos para que app.js procese la lógica
  // ---------------------------------------------------------------------------
  function handleLoginSubmit(event) {
    event.preventDefault();

    var username = loginUserInput ? loginUserInput.value.trim() : "";
    var password = loginPasswordInput ? loginPasswordInput.value.trim() : "";

    if (!username || !password) {
      if (loginError) {
        loginError.textContent = "Debes introducir usuario y contraseña.";
        loginError.classList.remove("d-none");
      }
      return;
    }

    if (loginError) {
      loginError.classList.add("d-none");
    }

    var loginEvent = new CustomEvent("app:login", {
      detail: {
        username: username,
        password: password,
      },
    });
    window.dispatchEvent(loginEvent);
  }

  // ---------------------------------------------------------------------------
  // Renderizado de tarjetas de items.
  // ---------------------------------------------------------------------------
  function createItemCard(item) {
    var col = document.createElement("div");
    col.className = "col";

    var card = document.createElement("article");
    card.className =
      "card h-100 item-card-status-border item-status-" + item.status;
    card.setAttribute("data-id", String(item.id));
    card.setAttribute("aria-label", "Item " + item.title);

    var cardBody = document.createElement("div");
    cardBody.className = "card-body d-flex flex-column";

    var title = document.createElement("h3");
    title.className = "card-title mb-1";
    title.textContent = item.title;

    var description = document.createElement("p");
    description.className = "card-text text-muted small mb-2";
    description.textContent =
      item.description && item.description.trim().length > 0
        ? item.description
        : "Sin descripción.";

    var statusBadge = document.createElement("span");
    statusBadge.className = "badge mb-2";
    statusBadge.textContent = getStatusLabel(item.status);
    statusBadge.classList.add(getStatusBadgeClass(item.status));

    var meta = document.createElement("p");
    meta.className = "text-muted small mb-3";
    meta.textContent = formatMetaText(item);

    var actionsContainer = document.createElement("div");
    actionsContainer.className =
      "mt-auto d-flex justify-content-end gap-2 item-card-actions";

    var editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "btn btn-sm btn-outline-primary";
    editButton.textContent = "Editar";
    editButton.setAttribute("aria-label", "Editar " + item.title);
    editButton.addEventListener("click", function () {
      populateFormForEdit(item);
    });

    var deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "btn btn-sm btn-outline-danger";
    deleteButton.textContent = "Eliminar";
    deleteButton.setAttribute("aria-label", "Eliminar " + item.title);
    deleteButton.addEventListener("click", function () {
      var confirmDelete = window.confirm(
        "¿Seguro que deseas eliminar este item?"
      );
      if (!confirmDelete) {
        return;
      }
      // Disparamos evento personalizado para que app.js gestione el borrado real.
      var deleteEvent = new CustomEvent("app:delete-item", {
        detail: { id: item.id },
      });
      window.dispatchEvent(deleteEvent);
    });

    actionsContainer.appendChild(editButton);
    actionsContainer.appendChild(deleteButton);

    cardBody.appendChild(title);
    cardBody.appendChild(description);
    cardBody.appendChild(statusBadge);
    cardBody.appendChild(meta);
    cardBody.appendChild(actionsContainer);

    card.appendChild(cardBody);
    col.appendChild(card);

    return col;
  }

  function getStatusLabel(status) {
    if (status === "in_progress") return "En progreso";
    if (status === "completed") return "Completado";
    return "Pendiente";
  }

  function getStatusBadgeClass(status) {
    if (status === "in_progress") return "bg-primary";
    if (status === "completed") return "bg-success";
    return "bg-warning text-dark";
  }

  function formatMetaText(item) {
    var created = new Date(item.createdAt);
    var formattedDate = created.toLocaleString();
    return "Creado: " + formattedDate;
  }

  // ---------------------------------------------------------------------------
  // Renderizado del listado completo de items, aplicando filtro por estado.
  // ---------------------------------------------------------------------------
  function renderItems(items, filterStatus) {
    currentItems = items.slice(); // Copia superficial para mantener estado interno.

    // Aplicamos filtro por estado si procede.
    var itemsToRender =
      filterStatus && filterStatus !== "all"
        ? currentItems.filter(function (item) {
            return item.status === filterStatus;
          })
        : currentItems;

    itemsContainer.innerHTML = "";

    if (itemsToRender.length === 0) {
      emptyState.classList.remove("d-none");
      return;
    }

    emptyState.classList.add("d-none");

    itemsToRender.forEach(function (item) {
      var cardCol = createItemCard(item);
      itemsContainer.appendChild(cardCol);
    });
  }

  // ---------------------------------------------------------------------------
  // Manejo del formulario de creación / edición.
  // ---------------------------------------------------------------------------
  function resetForm() {
    itemForm.reset();
    itemIdInput.value = "";
    itemStatusSelect.value = "pending";
    submitButtonText.textContent = "Crear item";
    submitButton.classList.remove("btn-success");
    submitButton.classList.add("btn-primary");
    cancelEditButton.classList.add("d-none");
    itemTitleInput.classList.remove("is-invalid");
  }

  function populateFormForEdit(item) {
    itemIdInput.value = String(item.id);
    itemTitleInput.value = item.title;
    itemDescriptionInput.value = item.description || "";
    itemStatusSelect.value = item.status || "pending";

    submitButtonText.textContent = "Actualizar item";
    submitButton.classList.remove("btn-primary");
    submitButton.classList.add("btn-success");
    cancelEditButton.classList.remove("d-none");

    itemTitleInput.focus();
  }

  function handleFormSubmit(event) {
    event.preventDefault();

    // Validación muy básica del campo título.
    if (!itemTitleInput.value.trim()) {
      itemTitleInput.classList.add("is-invalid");
      return;
    }
    itemTitleInput.classList.remove("is-invalid");

    var isEditMode = itemIdInput.value !== "";
    var itemPayload = {
      title: itemTitleInput.value.trim(),
      description: itemDescriptionInput.value.trim(),
      status: itemStatusSelect.value,
    };

    if (isEditMode) {
      var id = parseInt(itemIdInput.value, 10);
      var updateEvent = new CustomEvent("app:update-item", {
        detail: { id: id, data: itemPayload },
      });
      window.dispatchEvent(updateEvent);
    } else {
      var createEvent = new CustomEvent("app:create-item", {
        detail: itemPayload,
      });
      window.dispatchEvent(createEvent);
    }
  }

  function handleCancelEdit() {
    resetForm();
  }

  function handleFilterChange() {
    renderItems(currentItems, filterStatusSelect.value);
  }

  // ---------------------------------------------------------------------------
  // Conectamos eventos DOM al cargar la página.
  // ---------------------------------------------------------------------------
  if (itemForm) {
    itemForm.addEventListener("submit", handleFormSubmit);
  }
  if (cancelEditButton) {
    cancelEditButton.addEventListener("click", handleCancelEdit);
  }
  if (filterStatusSelect) {
    filterStatusSelect.addEventListener("change", handleFilterChange);
  }
  if (loginForm) {
    loginForm.addEventListener("submit", handleLoginSubmit);
  }
  if (logoutButton) {
    logoutButton.addEventListener("click", function () {
      var logoutEvent = new CustomEvent("app:logout");
      window.dispatchEvent(logoutEvent);
    });
  }

  // Al cargar el módulo, pedimos los componentes navbar y footer.
  if (navbarContainer) {
    loadComponent("components/navbar.html", navbarContainer);
  }
  if (footerContainer) {
    loadComponent("components/footer.html", footerContainer);
  }

  // ---------------------------------------------------------------------------
  // Exponemos una API mínima de uiController para que app.js pueda usarla.
  // ---------------------------------------------------------------------------
  var uiController = {
    renderItems: renderItems,
    resetForm: resetForm,
    showAlert: showAlert,
    showAppLayout: showAppLayout,
    showLoginLayout: showLoginLayout,
  };

  window.uiController = uiController;
})(window, document);

