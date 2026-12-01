# La Encuesta · Laboratorio 1

Interfaz de la Encuesta de la clase hecha con React y Vite: registro, preguntas y administración, construida con componentes, props y children. Todavía no tiene estado: los formularios se ven, pero no guardan datos (eso llega en el Laboratorio 2).

## Cómo ejecutarlo

Requisitos: Node 22 LTS y npm.

```bash
git clone https://github.com/Aleshuga1020/lab1_PIC.git
cd lab1_PIC
npm install
npm run dev
```

Abre la dirección que muestra la terminal (por defecto http://localhost:5173).

## Estructura

```
src/
├─ components/   un componente por archivo, con export default
│  ├─ Header.jsx · Footer.jsx
│  ├─ Panel.jsx            section + h2, recibe id, title y children
│  ├─ RegisterForm.jsx     nombre, correo y carrera
│  ├─ QuestionCard.jsx     fieldset + legend, recibe question, number, total y children
│  ├─ ChoiceOption.jsx     un radio con su label
│  ├─ TextAnswer.jsx       textarea con nombre accesible
│  └─ AdminQuestionForm.jsx
├─ data/questions.js       las 3 preguntas de prueba (kit)
├─ utils/formatProgress.js función pura «Pregunta N de M»
├─ App.jsx                 compone las tres pantallas dentro de Panel
└─ index.css               estilos globales
```

## Accesibilidad

- `header`, `main`, `section` y `footer`.
- Cada campo con `label` + `htmlFor`; cada pregunta en `fieldset` con `legend`.
- `aria-describedby` para el progreso de cada pregunta, la ayuda del correo y la ayuda de las opciones.

## Declaración de uso de IA

Se utilizó Claude (Anthropic) como apoyo para generar la estructura inicial de los componentes, los estilos y este README. El estudiante revisó cada archivo, comprobó la aplicación en el navegador (consola sin errores ni avisos) y verificó en DevTools → Accessibility el nombre accesible de cada campo y de cada pregunta.

Autor: Alejandro De La Cruz (Aleshuga1020).
