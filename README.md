# KAO-X — Catálogo digital gamer

Catálogo estático para GitHub Pages. No usa Supabase, base de datos, pasarela de pago ni backend. Los pedidos se preparan en el navegador y se envían a WhatsApp.

## Incluye

- Diseño adaptable a celular, tablet y computador.
- Paleta negra con acentos rojos, morados y verdes.
- 24 juegos y servicios digitales.
- 24 ilustraciones SVG originales incluidas localmente en `assets/`.
- Buscador, filtros por categoría y orden alfabético.
- Modal de selección de paquetes.
- Carrito lateral con cantidades, eliminación de artículos y persistencia local.
- Formulario opcional de nombre, ID/usuario y notas.
- Mensaje automático con el resumen completo al WhatsApp **+57 323 224 0077**.
- Descuento promocional configurable del 20% sobre precios base configurados.

## Antes de publicar: configura los precios

No se inventaron precios. Los paquetes vienen con `price: null`, por lo que el catálogo mostrará **Precio por confirmar** hasta que se establezcan.

1. Abre `products.js` con Visual Studio Code o el Bloc de notas.
2. Busca el juego y su paquete.
3. Cambia `price: null` por el precio base en pesos colombianos, sin puntos ni símbolo `$`.

Ejemplo:

```js
{ id: 'ff-100', name: '100 diamantes', price: 15000 }
```

El sistema aplicará automáticamente el descuento que esté configurado en `discountPercent`.

Para modificar el porcentaje, cambia esta línea al inicio de `products.js`:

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

1. Extrae todos los archivos del ZIP.
2. Sube el contenido de esta carpeta al repositorio `KAO-X` (no subas el ZIP).
3. En GitHub, abre **Settings → Pages**.
4. Selecciona **Deploy from a branch**, rama `main` y carpeta `/(root)`.
5. Guarda y espera a que termine la publicación.

El archivo de inicio debe quedar en la raíz del repositorio como `index.html`.

## Archivos principales

- `index.html`: estructura del catálogo.
- `styles.css`: diseño, responsive y efectos.
- `products.js`: juegos, paquetes, precios, descuento y WhatsApp.
- `app.js`: filtros, modal, carrito y generación del mensaje.
- `assets/`: ilustraciones SVG originales y favicon.

## Flujo del pedido

El cliente agrega paquetes al carrito, completa opcionalmente sus datos y pulsa **Enviar pedido por WhatsApp**. Se abrirá WhatsApp con el detalle del pedido. El precio final, la disponibilidad, la región y la forma de pago se confirman directamente por chat. Esta página no recibe pagos ni solicita contraseñas de cuentas de juego.

## Nota sobre las marcas

Los nombres de videojuegos y plataformas se usan únicamente para identificar categorías de recarga. Las ilustraciones incluidas son gráficos abstractos originales creados para esta plantilla; no son logos oficiales. Las marcas pertenecen a sus respectivos titulares.
