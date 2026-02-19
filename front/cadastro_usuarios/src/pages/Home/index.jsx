import { useEffect, useState } from "react";
import "../Home/style.css";
import { FaTrash, FaEdit } from "react-icons/fa";
import api from "../../services/api";

function Home() {
  const [users, setUsers] = useState([]);

  async function getUsers() {
    const usersFromApi = await api.get("/usuarios");

    setUsers(usersFromApi.data);
  }

  useEffect(() => {
    getUsers();
  }, []);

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
          <div className="user-info">
            <p>
              <strong>Nome:</strong> {user.name}
            </p>
            <p>
              <strong>Idade:</strong> {user.age}
            </p>
            <p>
              <strong>Email:</strong> {user.email}
            </p>
          </div>

          <div className="actions">
            <button className="delete-button">
              <FaTrash />
            </button>
            <button className="edit-button">
              <FaEdit />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Home;
