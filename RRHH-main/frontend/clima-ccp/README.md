# Clima Organizacional 2026 · Cámara de Comercio de Pereira

Tablero interactivo de la encuesta de clima organizacional 2026 de la CCP, elaborado por Affine.
Es un sitio estático (HTML, CSS y JavaScript), sin dependencias ni paso de compilación.

## Estructura

```
index.html                 Página del tablero
assets/css/styles.css      Estilos (semáforo de 4 niveles, modo claro y oscuro)
assets/js/datos.js         Resultados agregados de la encuesta (sin datos personales)
assets/js/app.js           Gráficas, filtros y tablas
assets/img/                Logo de Affine
```

Las gráficas usan Chart.js 4.4.4 desde jsDelivr.

## Secciones

1. **Comparativo 2025–2026**: las 7 dimensiones con núcleo comparable, con base 2025, resultado 2026, IC 95 %, diferencia, semáforos y tendencia.
2. **Dimensiones 2026**: las 10 dimensiones más Percepción Salarial y Beneficios Otorgados; favorabilidad, % favorable, top box y % desfavorable.
3. **Ítems**: 5 fortalezas, 5 oportunidades y la tabla de los 77 ítems de clima (con marca de efecto techo).
4. **Segmentos**: mapa de calor por área, género, edad, nivel académico, antigüedad, nivel del cargo, vinculación, sede y ciudad. No se muestran grupos con menos de 5 personas.
5. **Prioridades**: pesos relativos de Johnson sobre el ítem criterio y matriz importancia–resultado.
6. **Salario y beneficios**: línea base 2026.
7. **Preguntas abiertas**: temas de AB-01 y AB-02.
8. **Calidad de datos**: depuración, calidad de cada control, confiabilidad y detalle por encuesta.

## Verlo en tu computador

Abre `index.html` directamente en el navegador.

## Publicar en Vercel

1. Sube esta carpeta a un repositorio de GitHub.
2. En Vercel, elige **Add New → Project** e importa el repositorio.
3. En **Framework Preset** deja **Other**. No necesitas comando de build ni carpeta de salida.
4. Haz clic en **Deploy**.

## Actualizar los datos

`assets/js/datos.js` se genera con el script de análisis a partir de la base de respuestas, el instrumento y el listado de colaboradores. Si cambian los datos, vuelve a generar ese archivo; no lo edites a mano.
