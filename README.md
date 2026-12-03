# carta-neuromarketing-a4

Generador web **No-Code** (100% editable sin programar) para diseñar, actualizar por temporada y exportar a **PDF A4 doble cara** cartas gastronómicas con estética editorial limpia y principios de **Ingeniería de Menú** y **Neuromarketing Sensorial**.

Pensado como plantilla reutilizable para cafeterías, heladerías, juguerías, pastelerías o restaurantes que buscan acelerar la toma de decisiones en barra y elevar el ticket promedio de forma natural.

---

## 1. Cómo usar el editor sin código

1. **Abrir la herramienta:** Haz doble clic en `index.html` (o ábrelo en Chrome / Edge). Todos los cambios se guardan automáticamente en tu navegador (`localStorage`).
2. **Pestaña `Marca`:**
   - Personaliza el nombre de tu negocio, su descriptor en 2 líneas y la nota de cortesía al pie.
   - Elige el **Color de Fondo / Papel** y la **Paleta de Acento**.
   - Activa o desactiva las mini ilustraciones lineales (bocetos).
   - **Respaldo:** Usa **Guardar respaldo (.json)** antes de hacer cambios grandes de temporada para conservar versiones anteriores.
3. **Pestañas `Cara 1` y `Cara 2`:**
   - Edita títulos de categoría, **subtítulos / frases sensoriales**, nombres de productos, descripciones y precios.
   - Usa **`Visible / Oculto`** en cada producto para rotar sabores de verano/invierno sin borrarlos.
   - Usa **`Sección On / Apagada`** para ocultar bloques completos según temporada (por ejemplo, bebidas calientes en verano).
4. **Pestaña `Fuentes`:**
   - Conserva los 6 roles tipográficos independientes por defecto (Logo, Caligrafía del Encabezado, Títulos de Sección Mayúsculas, Títulos de Sección Cursiva, Subtítulos / Frases Sensoriales y Productos/Precios) o cámbialos/ajusta su tamaño en puntos (`pt`).
   - Puedes subir tus propias fuentes corporativas (`.ttf`, `.otf`, `.woff`, `.woff2`).
5. **Pestaña `Foto/QR`:**
   - Sube tu fotografía real **"Mesa Completa"** (*medida recomendada: **1200 × 750 px**, proporción horizontal 16:10 para 92 × 55 mm a 300 DPI*).
   - Edita o limpia las 3 etiquetas sobre la foto y configura la URL o imagen de tu código QR (redes sociales, carta digital o entretenimiento de mesa).
6. **Exportar PDF A4 listo para imprimir:**
   - Haz clic en **`Exportar PDF A4`** → Destino: **Guardar como PDF** → Tamaño: **A4** → Márgenes: **Ninguno** → Activar **Gráficos de fondo**.

---

## 2. Guía de Estrategias: Qué NO romper al adaptar la carta a tu negocio

Cada decisión visual y de redacción en esta plantilla responde a un principio psicológico medible. Cuando cargues tus propios productos o cambies precios por temporada, respeta estas 7 reglas:

### A. Triángulo de Oro y Prueba Social (Bloque destacado superior derecho)
- **Por qué está arriba a la derecha:** En lectura de doble página o formato vertical, la mirada hace un primer barrido hacia la zona superior derecha antes de detenerse en listas largas.
- **Evita palabras de descuento barato:** Frases como *"Ofertas"* o *"Ahorra"* reducen el valor percibido. Usar **prueba social** (*"Los Favoritos de la Casa"*, *"Más Pedidos"*, *"Selección del Chef"*) reduce la ansiedad de elección y posiciona tus combos más rentables como recomendaciones curadas.
- **Regla al editar:** Mantén esta zona reservada exclusivamente para tus **4 a 5 productos o combos de mayor margen**.

### B. Efecto Anclaje y Efecto Señuelo (Precios estratégicos)
- **Ancla Alta primero:** Coloca tu combo o plato de mayor precio en el **puesto #1** del bloque destacado. Al ver el precio más alto primero, el cerebro fija un punto de referencia elevado; inmediatamente después, los ítems siguientes se perciben más accesibles.
- **Efecto Señuelo:** Diseña tus combos para que llevar el paquete cueste **entre 15% y 25% menos** que sumar sus componentes sueltos, pero manteniéndose por encima de tu meta de ticket promedio.
- **Regla al editar:** Revisa que el ahorro percibido sea claro al comparar mentalmente con los precios individuales de las otras secciones.

### C. Reducción del "Dolor de Pagar" y Estrategia Mixta
- **Sin símbolos de moneda ni decimales innecesarios:** Los símbolos monetarios (`$`, `S/`, `€`) y los ceros (`.00`) activan la percepción de pérdida financiera. El generador limpia automáticamente símbolos y `.00`.
- **Estrategia Mixta (Editorial):**
  - *Bloques narrativos* (Combos, platos principales, especialidades): El precio va **integrado al final de la descripción** para que el cliente procese primero el placer sensorial antes de ver el costo.
  - *Listas rápidas* (Bebidas clásicas, acompañamientos, adicionales): Usan línea punteada sutil hasta el precio para lectura veloz.
- **Evita colisiones numéricas:** Nunca termines una descripción con otro número justo antes del precio (por ejemplo, evita `...de 16 oz 34`; escribe `...en vaso grande 34`).

### D. Paradoja de la Elección / Ley de Hick (Máximo 6 ítems)
- Cuando una categoría supera **5 o 6 ítems**, el tiempo de lectura se dispara y genera colas o indecisión en barra.
- El editor incluye un contador **`X/6 ítems`** en cada categoría. Si superas 6 ítems visibles, el indicador se torna ámbar como recordatorio: oculta un sabor de baja rotación antes de activar uno nuevo.
- **No partas una categoría entre columnas:** Mantiene la *Ley de Proximidad* (Gestalt) intacta y evita que el ojo salte de abajo hacia arriba buscando opciones.

### E. Lenguaje Sensorial (Corteza Gustativa)
Las listas planas de ingredientes (*"Fresa, plátano y chocolate"*) no estimulan el apetito. Cada descripción debe incluir **al menos 2 disparadores sensoriales**:
- **Temperatura:** *tibio, recién salido de plancha, bien helado, humeante*.
- **Textura:** *crocante, sedoso, aterciopelado, melcochudo, esponjoso, espeso*.
- **Brillo / Visual:** *baño brillante, hilos generosos, compota brillante, corona cremosa*.
- **Aroma / Sonido:** *recién molido, aroma fresco, burbujas finas*.

### F. Escena "Mesa Completa" (*Food Porn* + Congruencia)
- **Una sola fotografía potente vale más que diez pequeñas:** Llenar la carta de fotos pequeñas abarata la marca (efecto catálogo). Una sola escena de mesa con varios productos estrella juntos dispara el antojo de múltiples categorías a la vez.
- **Congruencia visual:** Asegúrate de que **cada etiqueta sobre la foto señale algo visible dentro de la imagen**. Si una etiqueta no corresponde a tu foto actual, déjala vacía desde la pestaña `Foto/QR`.

### G. Psicología del Color y Papel (Bases Sensoriales)
- **Fondos claros cálidos (`Marfil`, `Crema Mantequilla`):** Reducen el contraste agresivo del blanco puro bajo luces cálidas y evocan crema, vainilla y masas horneadas.
- **Acentos (`Espresso`, `Marino`, `Burdeos`, `Salvia`, `Terracota`, `Ciruela`):** El marrón/espresso estimula el deseo por cacao y café; el burdeos/ciruela potencia postres frutales y citas; el verde salvia resalta frescura natural.

---

## 3. Checklist rápido antes de imprimir
- [ ] El indicador superior marca **`✓ Encaje A4 perfecto`** en verde.
- [ ] Todas las categorías tienen entre **4 y 6 ítems visibles**.
- [ ] La foto real de **Mesa Completa** está cargada en `1200 × 750 px` (o superior en proporción 16:10) y sus etiquetas coinciden con lo que se ve en la foto.
- [ ] El código QR apunta al enlace correcto y fue probado con la cámara de un celular.
- [ ] En el diálogo de impresión del navegador: **Tamaño A4**, **Márgenes: Ninguno**, **Gráficos de fondo: Activado**.
