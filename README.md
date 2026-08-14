# Cinema Booking App - Frontend (Hito 2)

Aplicación web interactiva para la cartelera, selección de asientos y reserva de entradas de cine, construida con **Vite** y **TypeScript Vanilla** bajo estándares de tipado estricto y manipulación segura del DOM.

## 🚀 Características Principales

- **Selección de Películas:** Cartelera interactiva cargada de forma asíncrona con feedback visual.
- **Mapa de Sala Completo:** Grilla de asientos de la fila A a la M (10 columnas por fila, 130 asientos en total) con estados en tiempo real (Disponible, Seleccionado y Ocupado).
- **Selección Reactiva:** Control y validación estricta de la cantidad de asientos permitidos según las entradas solicitadas.
- **Cálculo Dinámico:** Total a pagar calculado y actualizado automáticamente en el resumen de la reserva.
- **Tipado Hermético:** Implementación 100% libre de `any`, con `enum` para el control de estados y Type Guards contra valores nulos en el DOM.

## 🛠️ Tecnologías Utilizadas

- **TypeScript** (Strict Mode, Type Guards, Interfaces y Enums)
- **Vite** (Vanilla TypeScript template)
- **HTML5 Semántico & CSS3 Moderno** (Diseño adaptable / Grid & Flexbox)

## 📦 Comandos de Instalación y Ejecución

1. **Instalar dependencias:**
   ```bash
   npm install