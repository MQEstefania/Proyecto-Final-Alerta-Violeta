// app.js
// Este es el punto de entrada principal de la aplicación.
// Aquí se:
// - Inicializa la app.
// - Se conectan los servicios de datos (apiService) con la interfaz (uiController).
// - Se gestionan los eventos de alto nivel como login, logout, crear, actualizar, eliminar y recargar items.
//
// Importante: este archivo no conoce detalles del DOM concreto (eso es tarea de uiController)
// ni detalles del almacenamiento (eso es tarea de apiService y storageService).

(function (window, document, apiService, uiController, storageService) {
  "use strict";

  // Clave usada para simular la sesión de usuario en LocalStorage.
  var SESSION_KEY = "apiFirstApp.userSession";

  // ---------------------------------------------------------------------------
  // Funciones auxiliares para manejar la sesión simulada
  // ---------------------------------------------------------------------------
  function getCurrentUser() {
    return storageService.get(SESSION_KEY, null);
  }

  function setCurrentUser(user) {
    storageService.save(SESSION_KEY, user);
  }

  function clearCurrentUser() {
    storageService.remove(SESSION_KEY);
  }

  // ---------------------------------------------------------------------------
  // Función que carga los items desde la "API" simulada y los envía al uiController.
  // ---------------------------------------------------------------------------
  function loadItems() {
    apiService
      .getData()
      .then(function (items) {
        var filterSelect = document.getElementById("filter-status");
        var currentFilter = filterSelect ? filterSelect.value : "all";
        uiController.renderItems(items, currentFilter);
      })
      .catch(function () {
        uiController.showAlert(
          "No se pudieron cargar los items. Inténtalo de nuevo.",
          "danger"
        );
      });
  }

  // ---------------------------------------------------------------------------
  // Manejadores de los eventos personalizados lanzados desde uiController.
  // ---------------------------------------------------------------------------
  function handleCreateItem(event) {
    var payload = event.detail;
    apiService
      .postData(payload)
      .then(function () {
        uiController.showAlert("Item creado correctamente.", "success");
        uiController.resetForm();
        loadItems();
      })
      .catch(function () {
        uiController.showAlert(
          "No se pudo crear el item. Inténtalo de nuevo.",
          "danger"
        );
      });
  }

  function handleUpdateItem(event) {
    var id = event.detail.id;
    var data = event.detail.data;

    apiService
      .updateData(id, data)
      .then(function () {
        uiController.showAlert("Item actualizado correctamente.", "success");
        uiController.resetForm();
        loadItems();
      })
      .catch(function () {
        uiController.showAlert(
          "No se pudo actualizar el item. Puede que ya no exista.",
          "danger"
        );
      });
  }

  function handleDeleteItem(event) {
    var id = event.detail.id;

    apiService
      .deleteData(id)
      .then(function () {
        uiController.showAlert("Item eliminado correctamente.", "success");
        loadItems();
      })
      .catch(function () {
        uiController.showAlert(
          "No se pudo eliminar el item. Puede que ya no exista.",
          "danger"
        );
      });
  }

  function handleRefreshItems() {
    loadItems();
  }

  // ---------------------------------------------------------------------------
  // Manejo de login y logout (usando una sesión simulada)
  // ---------------------------------------------------------------------------
  function handleLogin(event) {
    var credentials = event.detail;

    // En una app real aquí se llamaría a la API de autenticación.
    // Para esta demo, aceptamos cualquier usuario/contraseña y guardamos un objeto sencillo.
    var user = {
      username: credentials.username,
      loggedInAt: new Date().toISOString(),
    };

    setCurrentUser(user);
    uiController.showAppLayout(user);
    loadItems();
  }

  function handleLogout() {
    clearCurrentUser();
    uiController.resetForm();
    uiController.showLoginLayout();
  }

  // ---------------------------------------------------------------------------
  // Inicialización de la aplicación al cargarse el DOM.
  // ---------------------------------------------------------------------------
  function init() {
    // Comprobamos si ya existe una sesión simulada en LocalStorage.
    var user = getCurrentUser();
    if (user) {
      uiController.showAppLayout(user);
      loadItems();
    } else {
      uiController.showLoginLayout();
    }

    // Nos suscribimos a eventos personalizados lanzados desde uiController
    // para simular el flujo típico de una app que consume una API REST.
    window.addEventListener("app:create-item", handleCreateItem);
    window.addEventListener("app:update-item", handleUpdateItem);
    window.addEventListener("app:delete-item", handleDeleteItem);
    window.addEventListener("app:refresh-items", handleRefreshItems);
    window.addEventListener("app:login", handleLogin);
    window.addEventListener("app:logout", handleLogout);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(window, document, window.apiService, window.uiController, window.storageService);

