// storageService.js
// Este módulo centraliza todas las operaciones con LocalStorage.
// La idea es tener un único punto que se encargue de guardar, leer y borrar datos.

(function (window) {
  "use strict";

  // Clave base bajo la cual guardaremos la lista de items en LocalStorage.
  // Si en el futuro queremos cambiar la estructura, sólo tenemos que modificar aquí.
  var STORAGE_KEY = "apiFirstApp.items";

  // ---------------------------------------------------------------------------
  // Función interna para asegurar que siempre trabajamos con un array de items.
  // Si no existe nada en LocalStorage, devolvemos un array vacío.
  // ---------------------------------------------------------------------------
  function loadItemsArray() {
    var raw = window.localStorage.getItem(STORAGE_KEY);

    if (!raw) {
      return [];
    }

    try {
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      console.error("Error al parsear datos de LocalStorage", e);
      return [];
    }
  }

  // ---------------------------------------------------------------------------
  // Función interna para guardar el array completo de items en LocalStorage.
  // ---------------------------------------------------------------------------
  function saveItemsArray(items) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }

  // ---------------------------------------------------------------------------
  // Objeto público que expone operaciones genéricas.
  // Estas funciones son simples y reutilizables para cualquier tipo de dato.
  // ---------------------------------------------------------------------------
  var storageService = {
    // Esta función guarda un valor bajo una clave específica en LocalStorage.
    // value puede ser cualquier tipo de dato serializable a JSON.
    save: function (key, value) {
      try {
        var serialized = JSON.stringify(value);
        window.localStorage.setItem(key, serialized);
      } catch (e) {
        console.error("No se pudo guardar en LocalStorage", e);
      }
    },

    // Obtiene y deserializa un valor de LocalStorage por clave.
    // Si no existe la clave, devuelve el valor por defecto que se pase como parámetro.
    get: function (key, defaultValue) {
      var raw = window.localStorage.getItem(key);
      if (!raw) {
        return defaultValue;
      }
      try {
        return JSON.parse(raw);
      } catch (e) {
        console.error("No se pudo leer desde LocalStorage", e);
        return defaultValue;
      }
    },

    // Elimina una clave concreta de LocalStorage.
    remove: function (key) {
      window.localStorage.removeItem(key);
    },

    // Borra absolutamente todo el contenido de LocalStorage del sitio.
    // Se debe utilizar con cuidado.
    clear: function () {
      window.localStorage.clear();
    },

    // -----------------------------------------------------------------------
    // A partir de aquí añadimos funciones específicas para los "items" de la app.
    // Esto facilita la futura conexión con una API real, ya que centraliza toda
    // la lógica de persistencia local.
    // -----------------------------------------------------------------------

    // Devuelve todos los items guardados en LocalStorage.
    getItems: function () {
      return loadItemsArray();
    },

    // Guarda la lista completa de items.
    setItems: function (items) {
      saveItemsArray(items);
    },
  };

  // Exponemos storageService en el objeto global window para que otros módulos puedan usarlo.
  window.storageService = storageService;
})(window);

