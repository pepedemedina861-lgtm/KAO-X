# KAO-X — Catálogo con imágenes identificables de los juegos

## Publicación en GitHub Pages

Sube el contenido de esta carpeta directamente a la raíz de `pepedemedina861-lgtm/KAO-X`, conservando los nombres de archivo. Esta versión utiliza `./styles.css`, `./app.js`, `./products.js`, `./kao-x-kx.png` y `./favicon.svg`; ya no busca imágenes de juegos dentro de una carpeta `assets/`.

## Imágenes de juegos

Las tarjetas usan imágenes remotas identificables para cada juego o plataforma, configuradas en `products.js` mediante `imageUrl`. Se cargan desde sitios de prensa, tiendas y páginas de los titulares. `referrerpolicy="no-referrer"` reduce algunos bloqueos por referencia. Si un proveedor cambia o bloquea el enlace, la tarjeta muestra un respaldo con el nombre del juego en vez de un icono roto.

**Importante:** las imágenes, logos y marcas de terceros pertenecen a sus titulares o a los sitios de origen. KAO-X no está afiliado a los editores. Para uso comercial, verifica las licencias y condiciones de cada imagen; reemplaza cualquier imagen que no tengas derecho a utilizar por material propio o autorizado.

## Fuentes de imágenes

- `free-fire`: https://tekno.kompas.com/read/2022/06/21/08000097/garena-umumkan-logo-baru-free-fire
- `free-fire-max`: https://gadgetsnow.indiatimes.com/tech-news/free-fire-max-redeem-codes-today-september-22-new-codes-for-free-skins-and-diamonds/articleshow/134402719.cms
- `roblox`: https://apps.apple.com/us/app/roblox/id431946152
- `fortnite`: https://store.epicgames.com/p/fortnite
- `cod-mobile`: https://www.techradar.com/news/call-of-duty-mobile-to-be-available-in-india-by-november-2019
- `warzone`: https://blog.playstation.com/2023/06/07/new-battlegrounds-arrive-in-call-of-duty-modern-warfare-ii-and-warzone-season-04-live-june-14/
- `pubg-mobile`: https://tinhte.vn/thread/pubg-mobile-cuoc-cach-mang-cua-game-sinh-ton-tren-di-dong.3833956/
- `ea-fc-mobile`: https://help.ea.com/en/games/ea-sports-fc/fc-mobile/
- `ea-fc-console`: https://exongames.co.il/products/ea-sports-fc-26-standard-edition-%D7%9C%D7%9E%D7%97%D7%A9%D7%91
- `valorant`: https://www.pcgamer.com/valorant-has-14m-players-mobile-version-is-on-the-way/
- `genshin`: https://gnn.gamer.com.tw/detail.php?sn=194184
- `honkai`: https://experiencepoints.medium.com/honkai-star-rail-is-my-favourite-roguelike-eacbe07b5971
- `mobile-legends`: https://www.diez.hn/diezgaming/la-esports-world-cup-2024-de-arabia-saudita-confirma-su-primer-juego-competitivo-mobile-legends-bang-bang-LP17096159
- `brawl-stars`: https://www.redbull.com/za-en/Brawl-Stars-tips-for-beginners
- `clash-royale`: https://www.fonearena.com/blog/231620/clash-royale-gets-a-major-update-with-touchdown-game-mode-quests-and-more.html
- `clash-of-clans`: https://www.eurogamer.es/tencent-compra-supercell
- `minecraft`: https://www.windowscentral.com/gaming/minecraft/minecraft-119-the-wild-update-changelogs-are-now-available
- `steam`: https://seeklogo.com/vector-logo/306696/steam
- `xbox`: https://www.walmart.com/ip/48695418
- `playstation`: https://www.mediamarkt.de/de/product/_sony-playstation-guthaben-2987560.html
- `nintendo`: https://commons.wikimedia.org/wiki/File:Nintendo_eShop_Logo_(2025).jpg
- `league-of-legends`: https://medium.com/%40ucabmwz/culture-of-league-of-legend-and-the-emerging-e-sport-industry-fee1c9d919ed
- `rocket-league`: https://slope2game.io/rocket-league
- `pokemon-go`: https://www.sportskeeda.com/pokemon/pokemon-go-can-players-trick-game-making-seem-like-walking

## Editar productos y precios

Edita `products.js`. Introduce los precios reales en COP en cada paquete (`price: 15000`, por ejemplo). El descuento del 20% sigue configurado en `KAOX_CONFIG.discountPercent`. El número de WhatsApp está configurado en `KAOX_CONFIG.whatsapp`.

## Archivos

- `index.html`: estructura del catálogo.
- `styles.css`: diseño visual rojo y negro.
- `app.js`: filtros, modal, carrito y pedido de WhatsApp.
- `products.js`: juegos, paquetes, precios e imágenes.
- `kao-x-kx.png`: emblema KX.
- `favicon.svg`: icono del sitio.
