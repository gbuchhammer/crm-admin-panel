# CRM Admin — Gestión de Clientes (Next.js)

Panel administrativo rediseñado siguiendo el look & feel de las imágenes de referencia:
sidebar claro con marca "CRM Admin", header fijo con búsqueda/alertas/usuario, y una
pantalla "Clientes" con búsqueda + pestañas por cliente abierto (Saldo y Movimientos,
Bloqueo/Desbloqueo, Validación Biométrica, Abonos-Débitos, Reseteo PIN).

## Cómo correrlo

```bash
npm install
npm run dev
```

Abre `http://localhost:3000` (redirige a `/login`, y tras iniciar sesión a `/dashboard`).

**Credenciales de demo** (contraseña `123456` en todos los casos):
- `T00001` → Administrador (ve Configuración y puede Bloquear/Desbloquear clientes)
- `T00002` → Supervisor
- `T00003` → Agente

Build de producción:

```bash
npm run build
npm run start
```

## Estructura

```
app/
  layout.js                 AuthProvider + PageTitleProvider + CSS global
  page.js                   Redirige a /dashboard
  login/                    Pantalla de login
  (dashboard)/
    layout.jsx               Header + Sidebar + ClientesProvider + guardia de sesión
    dashboard/                Página de indicadores
    clientes/
      page.jsx                 Consume ClientesContext (persiste al navegar)
      clientes.css
    configuracion/
      page.jsx                 Submenú: Canal de notificación / Límites de Abono
      configuracion.css

components/
  layout/
    Sidebar.jsx / .css         Marca, nav principal, sección inferior, colapsable
    Header.jsx / .css          Título dinámico, búsqueda general, alertas, usuario
    Footer.jsx
  common/
    ConfirmModal.jsx / .css     Modal de confirmación reutilizable
    Switch.jsx                  Toggle on/off reutilizable
  clientes/
    TabBar.jsx                 "+ Nueva Búsqueda" fijo + pestañas por cliente abierto
    SearchPanel.jsx            Tipo de búsqueda por pestañas (Celular/DNI-CE) + complemento
    ClientInfoCard.jsx         Columna izquierda: datos del cliente, correo editable
    ClientTabsPanel.jsx        Columna derecha: navegación de pestañas del cliente
    tabs/
      SaldoMovimientosTab.jsx  Saldo, envío a correo, tabla con monto/estado
      BloqueoDesbloqueoTab.jsx Bloqueo/Desbloqueo (solo Administrador), comentario 5-50 caracteres
      ValidacionBiometricaTab.jsx  Generar/copiar/verificar enlace biométrico
      AbonosDebitosTab.jsx     Formularios de Abono (crédito) y Débito (cargo)
      ReseteoPinTab.jsx        Datos del dispositivo + ejecución de reseteo de PIN
  dashboard/
    TransactionsChart.jsx      Gráfico de dona + leyenda con filtro Total > Perfil > Usuario
  configuracion/
    ConfigSidebar.jsx           Sub-menú de Configuración Global
    CanalNotificacionPanel.jsx  Activar/desactivar OTP de reseteo de PIN por WhatsApp
    LimitesAbonoPanel.jsx       Límites de abono/débito por perfil

context/
  AuthContext.jsx             Sesión (sessionStorage) — 3 roles de demo
  PageTitleContext.jsx         Permite que cada página fije el título del Header
  ClientesContext.jsx          Nuevo: mantiene vivas las búsquedas/pestañas de Clientes
                                al navegar a Dashboard o Configuración y volver

config/menuConfig.js          Nav principal (Dashboard, Clientes) + sección inferior (Configuración)
lib/mockApi.js                Búsqueda, bloqueo/desbloqueo, biometría, abonos/débitos,
                                reseteo PIN, envío de estado de cuenta, canal de notificación,
                                límites de abono por perfil
lib/mockNotifications.js       Notificaciones de ejemplo para el icono de alerta
lib/format.js                  formatCurrency, formatCelular, formatDate, shortName, initials
styles/shared.css              Cards, botones, inputs, badges, status-pill (con borde), etc.
```

**Dependencia nueva:** `recharts`, usada por `TransactionsChart.jsx` (Dashboard) para el
gráfico de dona con leyenda.

## Sidebar

- **Superior**: logo "Y" + "CRM Admin" + subtítulo "Gestión de Clientes".
- **Navegación principal**: Dashboard, Clientes (visibles para los 3 roles de demo).
- **Sección inferior**: "Configuración" (solo Administrador) y "Cerrar Sesión" (siempre
  visible, ejecuta `logout()` y redirige a `/login`).
- **Botón colapsable** al final del sidebar: alterna entre modo expandido y solo-íconos.

## Header

- **Título** a la izquierda: se actualiza automáticamente por página mediante
  `usePageTitle('...')` (ver `context/PageTitleContext.jsx`). En Clientes cambia entre
  "Búsqueda de Cliente" y "Panel del Cliente" según haya o no un cliente activo.
- **Búsqueda general**: si escribes algo y presionas Enter, navega a `/clientes?q=...`
  y dispara automáticamente una búsqueda por celular con ese valor.
- **Icono de alerta**: muestra un punto rojo si hay notificaciones (mock) y despliega un
  listado al hacer clic.
- **Usuario logeado**: nombre + rol, en modo solo lectura (el logout vive en el sidebar).

## Persistencia de búsquedas al navegar (nuevo)

Las búsquedas y pestañas de clientes abiertas ya **no se pierden** al ir a Dashboard o
Configuración y volver a Clientes. Esto se logró moviendo todo el estado de Clientes
(tipo/valor de búsqueda, pestañas abiertas, pestaña activa, y el estado interno de cada
una: bloqueo, biometría, abonos/débitos, reseteo PIN) a `ClientesContext`, cuyo provider
vive en `app/(dashboard)/layout.jsx` — un layout que Next.js **no desmonta** al navegar
entre rutas hermanas (`/dashboard`, `/clientes`, `/configuracion`). La página `Clientes`
pasó de tener estado local a simplemente consumir ese contexto.

> Nota: como es estado en memoria del navegador, se pierde igualmente al recargar la
> página completa (F5) o cerrar la pestaña — eso no cambió, solo la navegación interna
> entre secciones del panel.

## Pantalla Dashboard

Además de las tarjetas de indicadores, incluye un **gráfico de dona con leyenda**
(`components/dashboard/TransactionsChart.jsx`, con `recharts`) que muestra el total de
transacciones divididas por tipo de operación:

- Bloqueos ejecutados
- Desbloqueos ejecutados
- Enlaces de validación generados
- Abonos Procesados
- Débitos Procesados
- Reseteos de PIN

Cada tipo tiene su propio color, tanto en el gráfico como en la leyenda (que además
muestra cantidad y porcentaje).

**Filtro escalonado** (Total de transacciones → Perfil → Usuario), con tres pestañas:
- **Total de Transacciones** (por defecto): agrega los datos de todos los usuarios.
- **Por Perfil**: aparece un selector de perfil (Administrador/Supervisor/Agente) y el
  gráfico se recalcula sumando solo los usuarios de ese perfil.
- **Por Usuario**: además del selector de perfil (para acotar la lista), aparece un
  segundo selector con los usuarios de ese perfil por nombre; el gráfico muestra
  entonces las transacciones de esa persona específica.

Los datos (roster de usuarios de ejemplo por perfil + conteos por tipo de transacción)
están en `lib/mockDashboard.js`, listos para reemplazar por tu servicio de reportes real.

## Pantalla Clientes

1. **Estado inicial**: la pestaña "+ Nueva Búsqueda" queda fija y siempre visible. El
   **Tipo de búsqueda** ahora se elige con pestañas ("Celular" / "DNI/CE") en vez de un
   combobox. Al elegir "DNI/CE" se habilitan dos campos: **Carnet** (obligatorio) y
   **Complemento** (opcional, texto libre — por ejemplo el complemento de un CE). Los
   campos de celular y carnet solo aceptan dígitos (se filtran caracteres no numéricos
   al escribir).
2. **Cliente encontrado**: se agrega una nueva pestaña con el identificador buscado y el
   nombre corto del cliente (ej. "987 654 321 | Maria F. Quispe"), resaltada en color
   sólido mientras está activa. Puedes tener **varios clientes abiertos en simultáneo**
   (cada uno con su propia pestaña, cerrable con la "×") y alternar entre ellos sin
   perder lo que llevabas cargado en cada uno.
3. **Vista de dos columnas** para el cliente activo:
   - **Izquierda — Datos principales**: avatar con iniciales, nombre, estado
     (**Activo/Bloqueado, ahora enmarcado con borde verde o rojo** respectivamente), DNI
     (+ complemento si se ingresó), celular vinculado (con check de verificado), correo
     electrónico **editable** con botón de guardar independiente, fecha de alta y nivel
     de cuenta.
   - **Derecha — Pestañas**: Saldo y Movimientos, Bloqueo/Desbloqueo, Validación
     Biométrica, Abonos-Débitos, Reseteo PIN.

### Saldo y Movimientos

- Saldo disponible, botón **"PDF Estado de Cuenta"** (simulado) y botón **"Enviar a
  Correo"**: al hacer clic abre un modal de confirmación — *"¿Está seguro de
  enviar el estado de cuenta al correo {correo del cliente}?"* — y solo al confirmar se
  simula el envío (con feedback de éxito).
- Tabla de movimientos con columnas **Monto** (en verde si es a favor, en rojo
  si es en contra) y **Estado** (ícono de confirmado), además del filtro por rango de
  fechas ya existente y la paginación.
- El gráfico de transacciones por tipo ya **no vive aquí** — se movió al Dashboard (ver
  más abajo) para dar una vista agregada en vez de una por cliente.

### Bloqueo/Desbloqueo — solo Administrador

La pestaña es visible para todos los roles, pero permanece **deshabilitada** (con
ícono de candado y tooltip) si el usuario no es Administrador. Al bloquear una cuenta:
- Requiere **Motivo** (FRAUDE, FATCA, ENAME CHECK, RETENCION JUDICIAL) y un
  **Comentario de 5 a 50 caracteres** (contador en vivo, `maxLength` aplicado), con
  confirmación previa a ejecutar.
- El estado del cliente cambia a "Bloqueado" automáticamente (se refleja en la tarjeta
  izquierda, ahora con el marco rojo).
- La misma pestaña ofrece luego el flujo de **Desbloqueo** (comentario de 5 a 50
  caracteres + confirmación), que regresa el estado a "Activo" (marco verde).

### Otras pestañas

- **Validación Biométrica**: genera un link (vigencia 15 min, según el copy), permite
  copiarlo, y un botón "Verificar" que resuelve a Pendiente/Exitosa/Fallida. Muestra
  también la última validación histórica del cliente (si existe).
- **Abonos-Débitos**: formularios independientes de Abono (crédito) y Débito (cargo)
  con monto, número de reclamo, fecha de incidencia, casuística y comentarios; cada uno
  genera un folio al procesarse.
- **Reseteo PIN**: rediseñada para calzar con la imagen de referencia — ícono "123"
  junto al título, panel lavanda que enmarca los 4 datos del dispositivo (Device ID,
  Estado, Fecha de Activación, Sistema Operativo) y el bloque de acción con confirmación
  previa.

## Pantalla Configuración (nueva)

Accesible solo para el rol Administrador desde el sidebar. Tiene un sub-menú propio
("CONFIGURACIÓN GLOBAL") con dos opciones:

### Canal de notificación - Reseteo de PIN

Título, descripción, un recuadro amarillo de advertencia ("Solo perfiles con el rol
Administrador de sistemas pueden modificar esta configuración") y una fila con el
switch on/off de WhatsApp (etiqueta "CONTINGENCIA", subtítulo "Envío vía integración WPP
al número registrado"). Botones "Cancelar"/"Guardar Cambios" solo se habilitan si hay
cambios sin guardar. El switch y los botones quedan deshabilitados si el usuario
autenticado no es Administrador (refuerzo adicional, ya que la sección ni siquiera
aparece en el menú para otros roles).

### Configuración de límites de Abono de perfiles

Lista de los 5 perfiles (`BXT`, `SUP_BXT`, `AUX_PC`, `SUP_RCL`, `CONT`) con su
descripción; al seleccionar uno se cargan sus límites en el panel derecho: 3 montos de
Abonos (unitario, por cliente en el día, total del día) y 3 de Débitos, con la misma
estructura. Incluye historial de última modificación (mock) y nota de advertencia sobre
el alcance del cambio. "Guardar Cambios" solo se habilita si hay modificaciones respecto
a los valores guardados.

## Datos de ejemplo

Todo vive en `lib/mockApi.js` (sin backend real). Hay un pool de 3 perfiles de cliente
de ejemplo; la búsqueda elige uno de forma determinística según el valor ingresado, así
que buscar distintos números normalmente abre pestañas con clientes distintos (útil para
probar el multi-tab). Escribe `notfound` como identificador para probar el caso sin
resultados.

## Personalización visual

Los tokens de color/tipografía siguen centralizados en `app/globals.css` (`:root`). El
sidebar y el header usan tema claro (fondo blanco, acentos morados) para igualar las
imágenes de referencia.
