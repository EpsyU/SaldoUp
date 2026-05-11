# SaldoUp

SaldoUp es una aplicación web frontend construida con **React + TypeScript + Vite** para simular la declaración anual de ISR de una persona física en México.

## Funcionalidades

- Captura ingresos por:
  - salarios
  - honorarios profesionales
  - arrendamiento
  - intereses
- Calcula ingresos acumulables, deducciones personales y la tarifa de ISR progresiva de 2024.
- Aplica límites de deducciones personales:
  - hasta el 15% de los ingresos acumulables
  - o hasta 5 UMAs anuales, lo que sea menor
- Consolida retenciones, pagos provisionales, pérdidas fiscales y créditos fiscales.
- Muestra resultado con saldo a cargo o a favor.
- Exporta el resumen a PDF.
- Almacena datos opcionalmente en `localStorage`.

## Arquitectura

- `src/components/`: UI y formularios
- `src/utils/taxCalculations.ts`: lógica fiscal
- `src/types/index.ts`: tipos del dominio fiscal
- `src/data/sampleData.ts`: datos de ejemplo

## Cómo ejecutar

Instala dependencias:

```bash
npm install
```

Levanta el servidor de desarrollo:

```bash
npm run dev
```

Compila para producción:

```bash
npm run build
```

Previsualiza el build:

```bash
npm run preview
```

## Docker (opcional)

Si quieres ejecutar la aplicación en un entorno controlado, puedes usar Docker. Esto evita diferencias de Node/npm entre máquinas y asegura que el proyecto corra igual en otra laptop.

Construye la imagen:

```bash
docker build -t saldoup-app .
```

Ejecuta el contenedor:

```bash
docker run --rm -p 8080:80 saldoup-app
```

Luego abre `http://localhost:8080`.

### ¿Ocupa mucho espacio?

- La imagen Docker final es razonable con `node:20-alpine` y `nginx:stable-alpine`.
- Ocupa más que solo copiar el código, pero es una buena opción si buscas reproducibilidad exacta.
- Si prefieres, puedes seguir usando USB + `npm install` si no quieres instalar Docker.

## Tareas de VS Code

Se agregó configuración de tareas en `.vscode/tasks.json`:

- `Start SaldoUp Dev Server`
- `Build SaldoUp`
- `Preview Production Build`

## Consideraciones

Esta herramienta es educativa y no sustituye la declaración oficial del SAT.
