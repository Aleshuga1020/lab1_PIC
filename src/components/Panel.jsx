import { useId } from "react";

// Panel reutilizable: no recibe id; lo genera React con useId,
// así cada instancia tiene un id único aunque se use varias veces.
const Panel = ({ title, children }) => {
  const titleId = useId();

  return (
    <section className="panel" aria-labelledby={titleId}>
      <h2 id={titleId} className="panel-title">{title}</h2>
      {children}
    </section>
  );
};

export default Panel;
