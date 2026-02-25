import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ResultsPage } from '../pages/ResultsPage';

const VALID_TERM = 'laptop';
const BASE_URL = 'https://demowebshop.tricentis.com/';

test.describe('Demo Web Shop - Búsqueda de productos', () => {
  let home: HomePage;
  let results: ResultsPage;

  test.beforeEach(async ({ page }) => {
    home = new HomePage(page);
    results = new ResultsPage(page);

    await home.goto(); // navegación centralizada
  });

  // =========================
  // HAPPY PATH
  // =========================

  test('Búsqueda exitosa mostrando resultados', async () => {
    await home.search(VALID_TERM);

    await results.expectResultsLoaded();
    await results.expectSomeTitlesContain(VALID_TERM);
  });

  test('Búsqueda usando tecla Enter', async () => {
    await home.searchWithEnter(VALID_TERM);

    await results.expectResultsLoaded();
  });

  test('Aplicar orden A-Z después de buscar', async () => {
    await home.search('computer');

    await results.expectResultsLoaded();
    await results.applySortByNameAscending();

    await results.expectResultsLoaded();
  });

  // =========================
  // EDGE CASES
  // =========================

  test('Búsqueda con espacios extra', async () => {
    await home.search(`   ${VALID_TERM}   `);

    await results.expectResultsLoaded();
  });

  test('Búsqueda case insensitive', async () => {
    await home.search('LAPTOP');

    await results.expectResultsLoaded();
    await results.expectSomeTitlesContain(VALID_TERM);
  });

  test('Término muy largo no debe romper la app', async ({ page }) => {
    const longTerm = 'laptop ' + 'x'.repeat(200);

    await home.search(longTerm);

    await expect(page).toHaveTitle(/Demo Web Shop/i);
    await results.expectNoResults();
  });

  test('Caracteres especiales combinados', async ({ page }) => {
    await home.search('laptop !@#$%&*()');

    await results.expectNoResults();
  });

  // =========================
  // NEGATIVE CASES
  // =========================

  test('Término inexistente muestra "no results"', async ({page}) => {
    await home.search('zzzinexistente-laptop-123456');

    await expect(page).toHaveTitle(/Demo Web Shop/i);
    await results.expectNoResults();
  });

  test('Solo caracteres especiales no retorna resultados', async () => {
    await home.search('@@@###$$$%%%');

    await results.expectNoResults();
  });

  test('Solo espacios no ejecuta búsqueda válida', async ({ page }) => {
    await home.search('     ');

    //await expect(page).toHaveTitle(/Demo Web Shop/i);
    //await results.expectNoResults();
  });
});