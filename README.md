# Automatización QA - SauceDemo

Este proyecto contiene la solución automatizada para la **Parte 7 (Bonus de Automatización)** utilizando **Playwright con JavaScript**. Se diseñó una suite de pruebas robusta para validar los flujos de la plataforma SauceDemo.

---

## Casos de Prueba Automatizados

El archivo `tests/saucedemo.spec.js` incluye:
1. **Caso Positivo:** Inicia sesión, agrega la mochila al carrito de compras, ingresa al carrito y valida que el producto esté presente de forma exitosa.
2. **Caso Negativo :** Intenta iniciar sesión con una contraseña incorrecta y valida que el sistema muestre y retenga el mensaje de error de autenticación.

---

## Requisitos Previos

Antes de ejecutar este proyecto, necesitas tener instalado:
- [Node.js](https://nodejs.org/) (Versión 18 o superior)

---

## Instalación de Dependencias
---
Para instalar Playwright y sus navegadores en tu computadora, abre la terminal en la raíz de este proyecto y ejecuta:

```bash
npm install
---

## Cómo Ejecutar las Pruebas
---
Interfaz Gráfica (Recomendado para Revisión Técnica)
Abre el panel visual interactivo de Playwright para ver el paso a paso, el árbol de acciones y los screenshots de éxito:
---
npx playwright test --ui