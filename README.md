# 📘 QA Automation Challenge – Cypress

Este repositório contém a automação solicitada no processo seletivo para QA Jr, incluindo:

- ✔️ Análise da User Story  
- ✔️ Criação dos Test Cases  
- ✔️ Automação da API `/books`  
- ✔️ Automação da busca na UI  
- ✔️ Automação da página de Profile + Login  
- ✔️ Estrutura moderna com **Cypress 15**
  

## 🚀 Tecnologias Utilizadas

- **Cypress 15.7.0**
- **Node.js 18+**
- API pública → `https://demoqa.com/swagger/#/BookStore`
- UI pública → `https://demoqa.com/books`

## ☝️ Perguntas relevantes para el PO:
1. Me imagino que no, pero los caracteres de la busca son Case-sensitive?
2. La pagina contiene algun componiente de carrusel, o es scroll infinito?
3. Las credenciales para entrar en la api, fueron verificadas? intente entrar con ellas pero no lo pude
4. Qual es el objetivo final deste Search? encontrar autores? livros favoritos? guardar informacion?
5. El criterio de acpetacion 2 parece haber sido comprobado, pero cuando no hay resultados de busca aparece "No Rows Found", no seria mejor si hubiera una mensaje mas clara y menos tecnica para el usuario??

## 📋 Casos de Prueba – Búsqueda de Libros (T1 a T3)
### 🔍 TC-001 – Búsqueda de libro por título
**US:** US-19667  
**Criticidad:** Alta  
**Pre-requisitos:** Estar en la página de búsqueda (`https://demoqa.com/books`)

**Pasos:**
1. Hacer clic en el campo de búsqueda.
2. Escribir el título del libro: **"Git Pocket Guide"**.

**Resultado Esperado:**  
El libro **"Git Pocket Guide"** debe aparecer en la lista, de forma filtrada.

**Estado:** ✔️ OK  
---

### 🔍 TC-002 – Búsqueda de libro por autor
**US:** US-19667  
**Criticidad:** Media  
**Pre-requisitos:** Estar en la página de búsqueda (`https://demoqa.com/books`)

**Pasos:**
1. Hacer clic en el campo de búsqueda.
2. Escribir el nombre del autor: **"Richard E. Silverman"**.

**Resultado Esperado:**  
Los libros del autor **Richard E. Silverman** deben aparecer en la lista, de forma filtrada.

**Estado:** ✔️ OK  
---

### 🔍 TC-003 – Búsqueda de libro por editorial
**US:** US-19667  
**Criticidad:** Media  
**Pre-requisitos:** Estar en la página de búsqueda (`https://demoqa.com/books`)

**Pasos:**
1. Hacer clic en el campo de búsqueda.
2. Escribir el nombre de la editorial: **"O'Reilly Media"**.

**Resultado Esperado:**  
Los libros publicados por **O'Reilly Media** deben aparecer en la lista, de forma filtrada.

**Estado:** ✔️ OK  
---

### 🔍 TC-004 – Filtrar libros en orden alfabético por Título
**US:** US-19667  
**Criticidad:** Baja  
**Pre-requisitos:** Estar en la página de búsqueda (`https://demoqa.com/books`)

**Pasos:**
1. Hacer clic en el botón **"Title"**.

**Resultado Esperado:**  
Los libros deben aparecer ordenados alfabéticamente por **título**.

**Estado:** ✔️ OK  
---

### 🔍 TC-005 – Filtrar autores en orden alfabético por Autor
**US:** US-19667  
**Criticidad:** Baja  
**Pre-requisitos:** Estar en la página de búsqueda (`https://demoqa.com/books`)

**Pasos:**
1. Hacer clic en el botón **"Author"**.

**Resultado Esperado:**  
Los libros deben ordenarse alfabéticamente según el **nombre del autor**.

**Estado:** ✔️ OK
---

### 🔍 TC-006 – Filtrar editoriales en orden alfabético por Editorial
**US:** US-19667  
**Criticidad:** Baja  
**Pre-requisitos:** Estar en la página de búsqueda (`https://demoqa.com/books`)

**Pasos:**
1. Hacer clic en el botón **"Publisher"**.

**Resultado Esperado:**  
Los libros deben ordenarse alfabéticamente según el **nombre del publicador/editorial**.

**Estado:** ✔️ OK  
---

### 🔍 TC-007 – Acceder al formulario de Login
**US:** US-19667  
**Criticidad:** Media  
**Pre-requisitos:** Estar en la página de búsqueda (`https://demoqa.com/books`)

**Pasos:**
1. Hacer clic en el botón **"Login"**.
2. Esperar la navegación o aparición del formulario.

**Resultado Esperado:**  
Debe aparecer un **formulario de inicio de sesión** para el usuario.

**Estado:** ✔️ OK
---

### 🔢 TC-008 – Digitar un número de páginas mayor que el límite permitido
**US:** US-19667  
**Criticidad:** Media  
**Pre-requisitos:** Estar en la página de búsqueda (`https://demoqa.com/books`)

**Pasos:**
1. Hacer clic en el campo de número de páginas.
2. Escribir un número mayor que **1**.

**Resultado Esperado:**  
No debe ser posible ingresar un número mayor al máximo permitido.

**Estado:** ✔️ OK  
---

### 🔢 TC-009 – Digitar un número de páginas mayor que el límite con opción “5 Rows”
**US:** US-19667  
**Criticidad:** Media  
**Pre-requisitos:** Estar en la página de búsqueda (`https://demoqa.com/books`)

**Pasos:**
1. Hacer clic en el selector de filas por página y elegir **“5 Rows”**.
2. Escribir un número mayor que **2**.

**Resultado Esperado:**  
No debe ser posible ingresar un número mayor al máximo permitido.

**Estado:** ❌ Fallo  
---

### 🔢 TC-010 – Digitar un número de páginas mayor que el límite con opción “10 Rows”
**US:** US-19667  
**Criticidad:** Media  
**Pre-requisitos:** Estar en la página de búsqueda (`https://demoqa.com/books`)

**Pasos:**
1. Hacer clic en el selector de filas por página y elegir **“10 Rows”**.
2. Escribir un número mayor que **1**.

**Resultado Esperado:**  
No debe ser posible ingresar un número mayor al máximo permitido.

**Estado:** ✔️ OK  
---

### 🔢 TC-011 – Digitar un número de páginas mayor que el límite con opción “20 Rows”
**US:** US-19667  
**Criticidad:** Media  
**Pre-requisitos:** Estar en la página de búsqueda (`https://demoqa.com/books`)

**Pasos:**
1. Hacer clic en el selector de filas por página y elegir **“20 Rows”**.
2. Escribir un número mayor que **1**.

**Resultado Esperado:**  
No debe ser posible ingresar un número mayor al máximo permitido.

**Estado:** ✔️ OK  
---

### 🔢 TC-012 – Digitar un número de páginas mayor que el límite con opción “25 Rows”
**US:** US-19667  
**Criticidad:** Media  
**Pre-requisitos:** Estar en la página de búsqueda (`https://demoqa.com/books`)

**Pasos:**
1. Hacer clic en el selector de filas por página y elegir **“25 Rows”**.
2. Escribir un número mayor que **1**.

**Resultado Esperado:**  
No debe ser posible ingresar un número mayor al máximo permitido.

**Estado:** ✔️ OK  
---

### 🔢 TC-013 – Digitar un número de páginas mayor que el límite con opción “50 Rows”
**US:** US-19667  
**Criticidad:** Media  
**Pre-requisitos:** Estar en la página de búsqueda (`https://demoqa.com/books`)

**Pasos:**
1. Hacer clic en el selector de filas por página y elegir **“50 Rows”**.
2. Escribir un número mayor que **1**.

**Resultado Esperado:**  
No debe ser posible ingresar un número mayor al máximo permitido.

**Estado:** ✔️ OK  
---

### 🔢 TC-014 – Digitar un número de páginas mayor que el límite con opción “100 Rows”
**US:** US-19667  
**Criticidad:** Media  
**Pre-requisitos:** Estar en la página de búsqueda (`https://demoqa.com/books`)

**Pasos:**
1. Hacer clic en el selector de filas por página y elegir **“100 Rows”**.
2. Escribir un número mayor que **2**.

**Resultado Esperado:**  
No debe ser posible ingresar un número mayor al máximo permitido.

**Estado:** ✔️ OK  
---

### ⏭️ TC-015 – Hacer clic en el botón “Next”
**US:** US-19667  
**Criticidad:** Alta  
**Pre-requisitos:** Estar en la página de búsqueda (`https://demoqa.com/books`)

**Pasos:**
1. Hacer clic en el botón **“Next”**.

**Resultado Esperado:**  
Debe avanzar a la siguiente página si existe una siguiente página disponible.

**Estado:** ✔️ OK  
---

### ⏮️ TC-016 – Hacer clic en el botón “Previous”
**US:** US-19667  
**Criticidad:** Alta  
**Pre-requisitos:** Estar en la página de búsqueda (`https://demoqa.com/books`)

**Pasos:**
1. Hacer clic en el botón **“Previous”**.

**Resultado Esperado:**  
Debe retroceder a la página anterior si existe una página anterior disponible.

**Estado:** ✔️ OK  
---

### ⏮️ TC-017 – El campo de búsqueda debe existir

**US**: US-19667
**Criticidad**: Alta
**Pre-requisitos**: Estar en la página de búsqueda (https://demoqa.com/books)

**Pasos**:
1. Localizar el campo de búsqueda (#searchBox).

**Resultado Esperado**:
El campo de búsqueda debe existir y tener el placeholder "Type to search".

Estado: ✔️ OK
---

### ⏮️ TC-018 – Validar API /Books

**US**: US-19667
**Criticidad**: Alta
**Pre-requisitos**: Estar en la página de búsqueda (https://demoqa.com/books)

**Pasos**:
Realizar una solicitud a la API https://demoqa.com/BookStore/v1/Books.

**Resultado Esperado**:
La API debe devolver 8 libros, cada uno con las propiedades title y author.

**Estado:** ✔️ OK
