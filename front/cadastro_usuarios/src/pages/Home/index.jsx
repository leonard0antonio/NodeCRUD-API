import "../Home/style.css";

function Home() {
  return (
    <div className="container">
      <form >
        <h1>Bem-vindo ao Cadastro de Usuários</h1>
        <input name="nome" type="text" />
        <input name="idade" type="number" />
        <input name="email" type="email" />
        <button type="button">Cadastrar</button>
      </form>
    </div>
  );
}

export default Home;
