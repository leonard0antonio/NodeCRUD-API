import "../Home/style.css";
import { FaTrash, FaEdit } from "react-icons/fa";

function Home() {
  const users = [
    {
      id: 1,
      nome: "João",
      idade: 30,
      email: "joaosdaemail.com"
    },
    {
      id: 2,
      nome: "Maria",
      idade: 25,
      email: "maria@email.com"
    }
  ];

//retorna a interface do cadastro de usuários, com um formulário para adicionar novos usuários e uma lista dos usuários cadastrados, cada um com opções para editar ou excluir.
  return (
    <div className="container">
      <form>
        <h1>Bem-vindo ao Cadastro de Usuários</h1>
        <input placeholder="Nome" name="nome" type="text" />
        <input placeholder="Idade" name="idade" type="number" />
        <input placeholder="Email" name="email" type="email" />
        <button type="button">Cadastrar</button>
      </form>

      {users.map((user) => (
        <div key={user.id} className="user-card">
          <p><strong>Nome</strong> {user.nome}</p>
          <p><strong>Idade</strong> {user.idade}</p>
          <p><strong>Email</strong> {user.email}</p>
          <button className="delete-button">
            <FaTrash />
          </button>
          <button className="edit-button">
            <FaEdit />
          </button>
        </div>
      ))}
      
    </div>
  );
}

export default Home;
