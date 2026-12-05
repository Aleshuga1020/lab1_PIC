# La Encuesta · Laboratorios 1 y 2

Interfaz de la Encuesta de la clase hecha con React y Vite: registro, preguntas y administración, construida con componentes, props y children. En el Laboratorio 2 se agregaron eventos y estado: al elegir una opción o escribir, la respuesta se guarda y el encabezado muestra «Respondiste N de 3 preguntas».

## Laboratorio 2: eventos y estado

- **03-08 Eventos:** cada `ChoiceOption` y `TextAnswer` avisa con `onChange`; «Borrar mis respuestas» es un `<button type="button">` con `onClick`.
- **03-09 useState:** las respuestas se guardan en `answers`; el progreso se calcula a partir de `answers` en cada render (dato derivado) y se muestra en el `Header` con `aria-live="polite"`.
- **03-10 Comunicación:** `answers` vive en `App` como `{ idDePregunta: valor }`. Baja como `checked` y `value`; sube con `onAnswer(questionId, value)`, y se reemplaza con `setAnswers((prev) => ({ ...prev, [questionId]: value }))`.
- **03-11 Panel reutilizable:** `Panel` recibe solo `title` y `children` y genera su id con `useId`; se usa tres veces.
- **03-12 y 03-13 DevTools:** en Elements solo cambian el texto del progreso, el `checked` o el `value` del campo y el `disabled` del botón; en React DevTools → Components se ve el State de `App`.

## Cómo ejecutarlo

Requisitos: Node 22 LTS y npm.

```bash
git clone https://github.com/Aleshuga1020/lab1_PIC.git
cd lab1_PIC
npm install
npm run dev
```

Revisión: `npm run lint` y `npm run build` terminan sin errores.

Abre la dirección que muestra la terminal (por defecto http://localhost:5173).

## Estructura

```
src/
├─ components/   un componente por archivo, con export default
│  ├─ Header.jsx           recibe answered y total
│  ├─ Footer.jsx
│  ├─ Panel.jsx            section + h2, recibe title y children; id con useId
│  ├─ RegisterForm.jsx     nombre, correo y carrera
│  ├─ QuestionCard.jsx     fieldset + legend, recibe question, number, total y children
│  ├─ ChoiceOption.jsx     un radio; recibe checked y onAnswer
│  ├─ TextAnswer.jsx       textarea; recibe value y onAnswer
│  └─ AdminQuestionForm.jsx
├─ data/questions.js       las 3 preguntas de prueba (kit)
├─ utils/formatProgress.js función pura «Pregunta N de M»
├─ App.jsx                 dueño de answers (useState); compone las tres pantallas
└─ index.css               estilos globales
```

## Accesibilidad

- `header`, `main`, `section` y `footer`.
- Cada campo con `label` + `htmlFor`; cada pregunta en `fieldset` con `legend`.
- `aria-describedby` para el progreso de cada pregunta, la ayuda del correo y la ayuda de las opciones.

## Declaración de uso de IA

Se utilizó Claude (Anthropic) como apoyo para generar la estructura inicial de los componentes, los estilos, los cambios de eventos y estado del Laboratorio 2 y este README. El estudiante revisó cada archivo, comprobó la aplicación en el navegador (consola sin errores ni avisos) y verificó en DevTools → Accessibility el nombre accesible de cada campo y de cada pregunta.

Autor: Alejandro De La Cruz (Aleshuga1020).
