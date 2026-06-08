// apiService.js
// Este módulo SIMULA llamadas a una API REST.
// Está diseñado para poder reemplazar fácilmente la simulación por llamadas reales
// a endpoints como:
//   GET    /api/items
//   POST   /api/items
//   PUT    /api/items/{id}
//   DELETE /api/items/{id}

(function (window, storageService) {
  "use strict";

  // Esta constante define un retraso artificial (en milisegundos) para imitar
  // la latencia de una llamada HTTP real.
  var SIMULATED_LATENCY_MS = 300;

  // Nombre de la clave bajo la cual guardamos los items en LocalStorage.
  var ITEMS_STORAGE_KEY = "apiFirstApp.items";

  // ---------------------------------------------------------------------------
  // Función auxiliar que envuelve un valor en una Promesa con retardo.
  // De esta forma, todas las funciones simulan ser asíncronas como fetch().
  // ---------------------------------------------------------------------------
  function withLatency(value, shouldReject) {
    return new Promise(function (resolve, reject) {
      setTimeout(function () {
        if (shouldReject) {
          reject(value);
        } else {
          resolve(value);
        }
      }, SIMULATED_LATENCY_MS);
    });
  }

  // ---------------------------------------------------------------------------
  // Inicialización de datos mock
  // Si LocalStorage no tiene items aún, creamos algunos de ejemplo.
  // ---------------------------------------------------------------------------
  function ensureMockData() {
    var existing = storageService.get(ITEMS_STORAGE_KEY, null);
    if (!existing) {
      var mockItems = [
        {
          id: 1,
          title: "Revisar diseño API",
          description: "Definir contratos para /api/items antes del desarrollo backend.",
          status: "in_progress",
          createdAt: new Date().toISOString(),
        },
        {
          id: 2,
          title: "Probar interfaz en móvil",
          description: "Verificar comportamiento responsive y accesibilidad básica.",
          status: "pending",
          createdAt: new Date().toISOString(),
        },
        {
          id: 3,
          title: "Documentar frontend",
          description: "Actualizar README con arquitectura y módulos.",
          status: "completed",
          createdAt: new Date().toISOString(),
        },
      ];
      storageService.save(ITEMS_STORAGE_KEY, mockItems);
    }
  }

  ensureMockData();

  // ---------------------------------------------------------------------------
  // Implementación de funciones que simulan los endpoints REST.
  // Cada función devuelve una Promesa, lo que permite cambiar a fetch() fácilmente.
  // ---------------------------------------------------------------------------
  var apiService = {
    // Simula GET /api/items
    // Devuelve la lista completa de items desde LocalStorage.
    getData: function () {
      var items = storageService.get(ITEMS_STORAGE_KEY, []);
      return withLatency(items);
    },

    // Simula POST /api/items
    // Crea un nuevo item y lo guarda en LocalStorage.
    postData: function (newItem) {
      var items = storageService.get(ITEMS_STORAGE_KEY, []);

      // Generamos un id sencillo basado en el máximo actual.
      var nextId =
        items.length > 0
          ? Math.max.apply(
              null,
              items.map(function (item) {
                return item.id;
              })
            ) + 1
          : 1;

      var itemToSave = {
        id: nextId,
        title: newItem.title,
        description: newItem.description || "",
        status: newItem.status || "pending",
        createdAt: new Date().toISOString(),
      };

      items.push(itemToSave);
      storageService.save(ITEMS_STORAGE_KEY, items);

      return withLatency(itemToSave);
    },

    // Simula PUT /api/items/{id}
    // Actualiza un item existente identificado por su id.
    updateData: function (id, updatedFields) {
      var items = storageService.get(ITEMS_STORAGE_KEY, []);
      var found = false;
      var updatedItem = null;

      var newItems = items.map(function (item) {
        if (item.id === id) {
          found = true;
          updatedItem = Object.assign({}, item, updatedFields, {
            updatedAt: new Date().toISOString(),
          });
          return updatedItem;
        }
        return item;
      });

      if (!found) {
        // En una API real se devolvería un error 404.
        return withLatency(
          { message: "Item no encontrado para actualizar.", id: id },
          true
        );
      }

      storageService.save(ITEMS_STORAGE_KEY, newItems);
      return withLatency(updatedItem);
    },

    // Simula DELETE /api/items/{id}
    // Elimina un item por su id.
    deleteData: function (id) {
      var items = storageService.get(ITEMS_STORAGE_KEY, []);
      var initialLength = items.length;

      var filtered = items.filter(function (item) {
        return item.id !== id;
      });

      if (filtered.length === initialLength) {
        // No se encontró el elemento, simulamos respuesta 404.
        return withLatency(
          { message: "Item no encontrado para eliminar.", id: id },
          true
        );
      }

      storageService.save(ITEMS_STORAGE_KEY, filtered);
      return withLatency({ success: true });
    },
  };

  // Exponemos apiService en window para poder usarlo desde otros módulos.
  window.apiService = apiService;
})(window, window.storageService);

