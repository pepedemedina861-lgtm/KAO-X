# KAO-X — Catálogo Gamer Rojo y Negro

Catálogo estático para GitHub Pages. No usa Supabase, base de datos, pasarela de pago ni backend. Los pedidos se preparan en el navegador y se envían a WhatsApp.

## Identidad visual

- Emblema KX integrado en el encabezado, portada y pie de página.
- Diseño negro con acentos rojos y texto en escala de grises.
- Cursor personalizado rojo/negro en computadores con mouse; en móviles se mantiene el control táctil nativo.
- Efectos de aparición al desplazarse, brillo, movimiento 3D de tarjetas, barridos luminosos y animación del emblema.

## Catálogo y funciones

- 24 juegos y servicios digitales.
- Ilustraciones SVG originales incluidas localmente en `assets/`.
- Buscador, filtros por categoría y orden alfabético.
- Modal de selección de paquetes.
- Carrito lateral con cantidades, eliminación de artículos y persistencia local.
- Formulario opcional de nombre, ID/usuario y notas.
- Mensaje automático con el resumen completo al WhatsApp **+57 323 224 0077**.
- Descuento promocional configurable del 20% sobre precios base configurados.
- Fallback de imagen integrado por si algún archivo local no se puede cargar.

## Antes de publicar: configura los precios

No se inventaron precios. Los paquetes vienen con `price: null`, por lo que el catálogo mostrará **Precio por confirmar** hasta que se establezcan.

1. Abre `products.js` con Visual Studio Code o el Bloc de notas.
2. Busca el juego y su paquete.
3. Cambia `price: null` por el precio base en pesos colombianos, sin puntos ni símbolo `$`.

Ejemplo:

```js
{ id: 'ff-100', name: '100 diamantes', price: 15000 }
```

El sistema aplicará automáticamente el descuento configurado en `discountPercent`. Para modificarlo, cambia esta línea al inicio de `products.js`:

```js
discountPercent: 20,
```

Usa `discountPercent: 0` para desactivar la promoción.

## Cambiar el WhatsApp

Al inicio de `products.js`, modifica:

```js
whatsapp: '573232240077',
```

Usa el número internacional sin `+`, espacios ni guiones.

## Publicar en GitHub Pages

1. Extrae el ZIP.
2. Sube **todo el contenido** extraído directamente a la raíz del repositorio `KAO-X`, incluida la carpeta `assets`. No subas solamente `index.html`.
3. En GitHub, abre **Settings → Pages**.
4. Selecciona **Deploy from a branch**, rama `main` y carpeta `/(root)`.
5. Guarda y espera a que termine la publicación.

El archivo `index.html` debe quedar en la raíz del repositorio y las ilustraciones deben quedar en `assets/` conservando sus nombres.

## Archivos principales

- `index.html`: estructura del catálogo y emblema KX.
- `styles.css`: diseño rojo/negro, responsive, efectos y cursor personalizado.
- `products.js`: juegos, paquetes, precios, descuento y WhatsApp.
- `app.js`: filtros, modales, carrito, animaciones y cursor.
- `assets/kao-x-kx.png`: emblema KX usado en la web.
- `assets/*.svg`: ilustraciones de juegos y favicon.

## Flujo del pedido

El cliente agrega paquetes al carrito, completa opcionalmente sus datos y pulsa **Enviar pedido por WhatsApp**. Se abrirá WhatsApp con el detalle del pedido. El precio final, la disponibilidad, la región y la forma de pago se confirman directamente por chat. Esta página no recibe pagos ni solicita contraseñas de cuentas de juego.

## Nota sobre marcas

Los nombres de videojuegos y plataformas se usan únicamente para identificar categorías de recarga. Las ilustraciones incluidas son gráficos abstractos originales creados para esta plantilla; no son logos oficiales. Las marcas pertenecen a sus respectivos titulares.
