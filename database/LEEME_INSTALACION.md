# Cómo instalar la base de datos en SQL Server

No necesitas descargar nada de internet. Los archivos **ya están en tu PC** dentro del proyecto.

## Ubicación de los archivos

```
c:\xampp\htdocs\appcursor\database\
```

| Archivo | Para qué sirve |
|---------|----------------|
| **INSTALAR_BASE_DATOS.sql** | ⭐ **Abre solo este** — hace todo en un paso |
| 01_esquema_base.sql | Solo tablas (si prefieres por partes) |
| 02_datos_ejemplo.sql | Solo datos de prueba |
| 03_vistas_consultas.sql | Solo vistas |

---

## Pasos en SQL Server Management Studio (SSMS)

### 1. Abrir SSMS
- Busca **SQL Server Management Studio** en el menú Inicio de Windows.
- Si no lo tienes, descárgalo aquí: https://aka.ms/ssmsfullsetup

### 2. Conectar al servidor
- **Servidor:** `localhost` o `.\SQLEXPRESS` (si instalaste Express)
- **Autenticación:** Windows o SQL Server (usuario `sa` y tu contraseña)

### 3. Abrir el script
1. Menú **Archivo** → **Abrir** → **Archivo…**
2. Navega a:
   ```
   c:\xampp\htdocs\appcursor\database\INSTALAR_BASE_DATOS.sql
   ```
3. Clic en **Abrir**

### 4. Ejecutar
1. Presiona **F5** o el botón **Ejecutar** (▶)
2. Abajo en **Mensajes** debe aparecer:
   ```
   INSTALACIÓN FINALIZADA — Base: Alerta_Violeta_Final
   ```

### 5. Verificar
En el panel izquierdo:
1. Clic derecho en **Bases de datos** → **Actualizar**
2. Debe aparecer **Alerta_Violeta_Final**
3. Expándela → **Tablas** → verás `UsuariaAVF`, `ReporteAVF`, etc.

---

## Qué se corrigió respecto a tu script original

| Corrección | Detalle |
|------------|---------|
| Sintaxis SQL | Comas entre columnas en `ReporteAVF` |
| `es_emergencia` | Campo para el botón de pánico |
| `password` en `ProfesionalAVF` | Login de profesionales |
| `ZonaInseguraAVF` | Tabla nueva para zonas inseguras |
| `tipo_recurso` | Valores: Psicologico, Social, Legal, Educativo |

---

## Usuarios de prueba (después de ejecutar el script)

| Rol | Email | Contraseña |
|-----|-------|------------|
| Usuaria | maria@gmail.com | Alerta123 |
| Admin | admin@alertavioleta.edu | Alerta123 |
| Profesional | psicologa@alerta.com | Alerta123 |

> Al arrancar el backend Spring, las contraseñas se sincronizan automáticamente a `Alerta123`.

---

## Copiar la carpeta a otro PC (USB / correo)

Copia toda la carpeta:
```
c:\xampp\htdocs\appcursor\database\
```
En el otro equipo abre `INSTALAR_BASE_DATOS.sql` en SSMS igual que arriba.
