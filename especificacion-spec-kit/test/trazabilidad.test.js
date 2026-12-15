// Cada requisito de specs/NNN-nombre/spec.md (formato de Spec Kit: «- **FR-001**: …») tiene al menos
// un test que empieza por «NNN FR-001:», y cada test con identificador tiene su requisito.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const raiz = join(import.meta.dirname, '..');

// Spec Kit vuelve a numerar FR-001 en cada especificación:
// el identificador lleva también su número (001, 002…).
const REQUISITO = /^- \*\*(FR-\d+[a-z]?)\*\*:/gm;
const MENCION = /\bFR-\d+[a-z]?\b/g;
const TEST = /test\(['"`](\d+ FR-\d+[a-z]?):/g;

const especificaciones = readdirSync(join(raiz, 'specs')).map((carpeta) => ({
  numero: carpeta.match(/^\d+/)[0],
  // Sin los comentarios de la plantilla, que traen ejemplos de requisitos.
  texto: readFileSync(join(raiz, 'specs', carpeta, 'spec.md'), 'utf8').replace(/<!--[\s\S]*?-->/g, ''),
}));
const requisitos = especificaciones.flatMap(({ numero, texto }) =>
  [...texto.matchAll(REQUISITO)].map(([, id]) => `${numero} ${id}`),
);
const tests = readdirSync(join(raiz, 'test'))
  .filter((nombre) => nombre.endsWith('.test.js'))
  .map((nombre) => readFileSync(join(raiz, 'test', nombre), 'utf8').replace(/^\s*\/\/.*$/gm, ''))
  .join('\n');
const testsConRequisito = [...tests.matchAll(TEST)].map(([, id]) => id);

test('la especificación tiene requisitos', () => {
  assert.notEqual(requisitos.length, 0, 'No se ha encontrado ningún «- **FR-001**:» en specs/');
});

test('cada requisito mencionado está escrito con el formato que se comprueba', () => {
  const malEscritos = especificaciones.flatMap(({ numero, texto }) =>
    [...new Set(texto.match(MENCION) ?? [])]
      .map((id) => `${numero} ${id}`)
      .filter((id) => !requisitos.includes(id)),
  );
  assert.deepEqual(malEscritos, [], `Requisitos con otro formato: ${malEscritos.join(', ')}`);
});

test('cada requisito tiene su test', () => {
  const sinTest = requisitos.filter((id) => !testsConRequisito.includes(id));
  assert.deepEqual(sinTest, [], `Requisitos sin test: ${sinTest.join(', ')}`);
});

test('cada test con identificador corresponde a un requisito que existe', () => {
  const huerfanos = testsConRequisito.filter((id) => !requisitos.includes(id));
  assert.deepEqual(huerfanos, [], `Tests de requisitos que ya no están: ${huerfanos.join(', ')}`);
});
