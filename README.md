# 🍪 IsmaCookies — App de ventas y menú online

![IsmaCookies](portada.jpg)

Aplicación web hecha a la medida para administrar dos emprendimientos familiares desde el celular: **Isma Cookies** (galletas New York, cuyas ganancias van a las clases de música y natación de Ismael) y una línea de **vitaminas**. Reemplazó un control manual en Excel.

Incluye dos partes:

| Parte | Archivo | Para quién |
|---|---|---|
| **App de gestión** (instalable como app en el celular) | `app.html` | La dueña del negocio |
| **Menú público** para hacer pedidos por WhatsApp | `index.html` | Las clientas |

🔗 **Menú en vivo:** https://andresfelipemorales.github.io/isma/

---

## ✨ Funcionalidades

### App de gestión (`app.html`)
**Galletas**
- Pedidos al proveedor numerados (Pedido #1, #2…), cada uno con muchas clientas.
- Precios por cantidad (1, 12+, 20+) y envío del proveedor repartido por galleta.
- Estados de pago: *Deben / Abonaron / Pagaron*, abonos y cobros por WhatsApp con plantilla editable.
- Mensaje automático al proveedor con el total por sabor.
- Vendedores con color y link propio del menú, para saber quién trajo cada pedido.
- Anchetas y cajas, frases sugeridas para las bolsas, entregas con o sin domicilio.
- Programa de fidelización: referidos, racha de pedidos seguidos y combo entre amigas, aplicados solos.
- **Pegar de WhatsApp:** convierte el mensaje del menú en un pedido; si la clienta ya tenía pedido, le suma.

**Vitaminas**
- Proveedores, catálogo, ventas agrupadas por pedido y por proveedor.
- Socios con comisión según el margen y mensaje con sus ganancias.
- Descuento por cantidad, precio especial recordado por clienta y alertas de recompra según la duración del producto.
- Enlaces para comparar precios en tiendas.

**General**
- Estadísticas: ganancias, lo más vendido, sabor más rentable, ventas por vendedor y socio.
- Opiniones de clientas calificadas con 🍪 y tarjeta lista para subir al estado.
- Difusión de mensajes, borradores automáticos, copia de seguridad (descargar / restaurar).
- Instalable como app (PWA) con ícono propio.

### Menú público (`index.html`)
- Catálogo con fotos, precios claros y combo con amiga.
- Arma el pedido y lo envía por WhatsApp ya escrito.
- Link por vendedor (`/isma/#gloria`) que marca el pedido con su nombre.
- Página de opinión (`#o=…`) donde la clienta califica con galletas que se "hornean" al tocarlas.
- Lee los sabores, precios y datos desde `menu.json`, así el link se mantiene corto.

---

## 🛠️ Tecnologías
- **HTML, CSS y JavaScript puro** (sin frameworks), un solo archivo por página.
- **localStorage** para guardar los datos en el dispositivo, con copia de seguridad en JSON.
- **PWA**: `app.webmanifest` + íconos para instalarla en el celular.
- **GitHub Pages** para el hosting gratuito.
- Enlaces `wa.me` / WhatsApp Web para enviar mensajes.
- Probado con **Playwright** en tamaño de celular.

---

## 📁 Estructura
```
isma/
├── index.html          # Menú público y página de opiniones
├── app.html            # App de gestión (PWA)
├── app.webmanifest     # Configuración para instalar la app
├── menu.json           # Sabores, precios y datos del menú (lo genera la app)
├── portada.jpg         # Imagen de vista previa al compartir el link
├── logo.jpg            # Logo del menú
├── icono-192.png / icono-512.png / icono-1024.png
└── galleta-*.jpg       # Fotos de cada sabor
```

---

## 🚀 Cómo publicarlo
1. Sube los archivos a un repositorio de GitHub.
2. Ve a **Settings › Pages**, escoge la rama `main` y la carpeta `/ (root)`.
3. El menú queda en `https://<usuario>.github.io/<repo>/` y la app en `.../app.html`.
4. Abre `app.html` en Chrome del celular › menú ⋮ › **Agregar a la pantalla principal**.

### Actualizar el menú
En la app, **Ajustes › Link de tu menú › 📋 Copiar contenido**, y pega ese texto en `menu.json` del repositorio.

---

## 🔒 Datos
Los datos del negocio (clientas, pedidos, pagos) **no están en este repositorio**: se guardan solo en el celular donde se usa la app. Para no perderlos, haz una copia de seguridad desde **Ajustes** de vez en cuando.

---

Hecho por **Andrés Felipe Ortiz Morales** · [GitHub](https://github.com/AndresFelipeMorales)
