const Header = ({ answered, total }) => (
  <header className="header">
    <p className="header-kicker">PIC · Unidad 2</p>
    <h1 className="header-title">La Encuesta</h1>
    <p className="header-progress" aria-live="polite">
      Respondiste {answered} de {total} preguntas
    </p>
  </header>
);

export default Header;
