function CartaoPerfil() {
  const nome = "Pablo Ferreira Fernandes";
  const turma = "Informática 3º ano B";
  const hobby = "tocar guitarra";
  const materias = ["Português", "Matemática", "Geografia"];

  return (
    <>
      <div className="container my-4">
        <div className="row justify-content-center">
          <div className="col-12 col-md-6">
            <div className="card shadow">
              <div className="card-header bg-success text-white">
                Cartão de Perfil
              </div>
              <div className="card-body">
                <h5 className="card-title">{nome}</h5>
                <p className="card-text">Turma: {turma}</p>
                <p className="card-text">Nas horas vagas gosto de {hobby}.</p>
                <ul className="list-group mb-3">
                  {materias.map((materia) => (
                    <li className="list-group-item" key={materia}>
                      {materia}
                    </li>
                  ))}
                </ul>
                <button className="btn btn-primary">Saiba mais</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default CartaoPerfil;
