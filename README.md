# Tests que detectan fallos

Código de tres artículos de [rubentejera.com](https://rubentejera.com/) sobre cómo saber si los tests prueban algo, sobre todo cuando los escribe un agente de IA. Cada carpeta es un proyecto independiente, con sus dependencias fijadas:

| Carpeta | Artículo | Qué muestra |
| --- | --- | --- |
| `mutacion/` | Mutation testing: [pruebas de mutación con Stryker](https://rubentejera.com/pruebas-de-mutacion/) | Una cobertura del 100 % que no detecta un fallo en el límite, y los tests que lo arreglan |
| `propiedades/` | Property-based testing: [pruebas basadas en propiedades](https://rubentejera.com/pruebas-basadas-en-propiedades/) | Dos ejemplos en verde y una propiedad que encuentra el fallo con un céntimo entre dos personas |
| `propiedades/python/` | El mismo artículo, en Python | La propiedad de la suma con Hypothesis: falla con `round` y pasa repartiendo el resto con `divmod` |
| `especificacion/` | [Spec-driven development (SDD): qué es y cuándo usarlo](https://rubentejera.com/spec-driven-development/) | Criterios de aceptación con identificador y un test que comprueba que cada uno tiene el suyo |
| `especificacion-spec-kit/` | El mismo artículo, con el formato de Spec Kit | Requisitos `- **FR-001**:` en `specs/NNN-nombre/spec.md` y un test de trazabilidad con el número de la funcionalidad (`001 FR-001`) y una guarda para los requisitos con otro formato |

El historial va paso a paso: cada commit es un momento del artículo.

## Requisitos

Node.js 24.22.3 o posterior (`.node-version`).

## Uso

En cada carpeta:

```bash
npm ci
npm test
```

En `mutacion/`, además, `npm run test:mutacion` pasa Stryker; la CI falla si algún mutante sobrevive.

En `propiedades/python/` (Python 3.14):

```bash
python -m venv .venv
. .venv/bin/activate
pip install -r requirements.txt
python -m pytest -q
```

## Qué hizo la IA

Desarrollado con el enfoque [IA Limpia](https://rubentejera.com/que-es-la-ia-limpia/): un agente de IA escribe el código siguiendo los pasos de cada artículo, los tests y Stryker validan cada paso y el resultado se revisa y se aprueba a mano antes de publicarlo. Las cifras de los artículos salen de ejecutar este código con las versiones fijadas en cada `package.json`.

## Licencia

MIT. Ver `LICENSE`.
