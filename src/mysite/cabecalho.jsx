function Cabecalho() {
  const nomeCurso = "Curso Técnico em Informática";
  const estudante = "Pablo Ferreira Fernandes";
  const escola = "Colégio Técnico de Bom Jesus";

  return (
    <>
      <header className="bg-primary text-white text-center p-4">
        <h2>{nomeCurso}</h2>
        <h4>{estudante}</h4>
        <h4>{escola}</h4>
      </header>
      <div className="alert alert-info text-center mb-0" role="alert">
        Bem-vindo à minha aplicação React!
      </div>
    </>
  );
}

export default Cabecalho;







