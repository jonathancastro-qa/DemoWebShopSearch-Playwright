## Demo Web Shop - Playwright UI Tests

Proyecto de automatización de pruebas UI con **Playwright** usando el patrón **Page Object Model (POM)**.  
El sitio bajo prueba es la tienda de demo **Demo Web Shop** (`https://demowebshop.tricentis.com/`).

El foco principal es automatizar el flujo de **búsqueda de productos** (por ejemplo, "laptop") incluyendo casos **positivos**, **borde** y **negativos**, ejecutando las pruebas en **Chrome** y **Edge** en modo visual.

---

### Tecnologías

- **Playwright** (`@playwright/test`)
- **TypeScript**
- Navegadores:
  - Google **Chrome**
  - Microsoft **Edge**

La configuración de Playwright ya está preparada en `playwright.config.ts` para ejecutar en modo **no headless**.

---

### Estructura del proyecto

- `playwright.config.ts`  
  Configuración de Playwright (baseURL, navegadores, modo visual, etc.).

- `pages/`  
  Clases POM que modelan las páginas de la aplicación:
  - `HomePage.ts`: manejo del buscador de la página principal.
  - `ResultsPage.ts`: manejo de la página de resultados de búsqueda.

- `tests/`  
  Suites de pruebas automatizadas:
  - `demoWebShopSearch.spec.ts`: pruebas de búsqueda (`laptop`, `computer`, casos borde y negativos).

- `package.json`  
  Dependencias y scripts de NPM para ejecutar las pruebas.

---

### Instalación

1. Clonar o descargar el proyecto.
2. Instalar dependencias:

npm install
npx playwright install

---

### Ejecución

1. Ejecutar todas las pruebas definidas en el proyecto:
npx playwright test

2. Ejecutar pruebas en modo visual (no headless):
npx playwright test --headed

3. Ejecutar pruebas en un navegador específico (ejemplo: Chrome)
npx playwright test --project=chromium

4. Ejecutar pruebas en un navegador específico (ejemplo: Chrome)
npx playwright test --project=chromium

5. Ejecutar una prueba específica
npx playwright test tests/demoWebShopSearch.spec.ts

6. Ejecutar un test especifico
Playwright permite marcar un test o un grupo de tests con .only para que solo se ejecute ese caso. Ejemplo:
test.only('buscar computer', async ({ page }) => {
    await page.goto('/');
    await page.fill('input[name="q"]', 'computer');
    await page.click('input[value="Search"]');
    await expect(page.locator('.product-item')).toContainText('Computer');
  });

### Reportes

1. Playwright genera reportes automáticos en la carpeta playwright-report/.
- Abrir el reporte interactivo en el navegador:
npx playwright show-report

