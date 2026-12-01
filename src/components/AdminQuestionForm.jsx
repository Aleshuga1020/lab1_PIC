const AdminQuestionForm = () => (
  <form className="form">
    <div className="field">
      <label htmlFor="admin-text">Texto de la pregunta</label>
      <input id="admin-text" name="text" type="text" required />
    </div>
    <div className="field">
      <label htmlFor="admin-type">Tipo</label>
      <select id="admin-type" name="type" defaultValue="single">
        <option value="single">Opción única</option>
        <option value="text">Texto libre</option>
      </select>
    </div>
    <div className="field">
      <label htmlFor="admin-options">Opciones</label>
      <textarea id="admin-options" name="options" rows="4" aria-describedby="admin-options-help" />
      <p id="admin-options-help" className="help">Escribe una opción por línea.</p>
    </div>
    <div className="choice">
      <input id="admin-required" name="required" type="checkbox" />
      <label htmlFor="admin-required">Obligatoria</label>
    </div>
    <button type="submit" className="button">Agregar pregunta</button>
  </form>
);

export default AdminQuestionForm;
