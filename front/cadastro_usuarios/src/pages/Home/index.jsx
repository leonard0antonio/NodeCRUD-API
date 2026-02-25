import { useEffect, useState, useRef } from "react";
import "../Home/style.css";
import { FaTrash, FaEdit } from "react-icons/fa";
import api from "../../services/api";

// Função principal que define e renderiza a interface do componente Home
function Home() {
  const [users, setUsers] = useState([]);

  const inputName = useRef();
  const inputAge = useRef();
  const inputEmail = useRef();

  async function getUsers() {
    const usersFromApi = await api.get("/usuarios");

    setUsers(usersFromApi.data);
  }

  // Função assíncrona responsável por cadastrar um novo usuário na base de dados
  async function creatUsers() {
    await api.post("/usuarios", {
      name: inputName.current.value,
      age: inputAge.current.value,
      email: inputEmail.current.value,
    });

    getUsers();
  }

  // Função assíncrona responsável por excluir um usuário do sistema a partir do seu ID
  async function deleteUsers(id) {
    await api.delete(`/usuarios/${id}`);
    getUsers();
  }

  // Função assíncrona responsável por enviar os dados modificados de um usuário para a API
  async function editUsers() {
    await api.put(`/usuarios/${editingUserId}`, {
      name: inputName.current.value,
      age: Number(inputAge.current.value),
      email: inputEmail.current.value,
    });

    setEditingUserId(null);

    inputName.current.value = "";
    inputAge.current.value = "";
    inputEmail.current.value = "";

    getUsers();
  }

  const [editingUserId, setEditingUserId] = useState(null);

  // Função responsável por preparar a interface quando o usuário clica no botão de editar
  function startEditing(user) {
    setEditingUserId(user.id);

    inputName.current.value = user.name;
    inputAge.current.value = user.age;
    inputEmail.current.value = user.email;
  }

  useEffect(() => {
    getUsers();
  }, []);

  //retorna a interface do cadastro de usuários, com um formulário para adicionar novos usuários e uma lista dos usuários cadastrados, cada um com opções para editar ou excluir.
  return (
    <div className="container">
      <form>
        <h1>Bem-vindo ao Cadastro de Usuários</h1>
        <input placeholder="Nome" name="nome" type="text" ref={inputName} />
        <input placeholder="Idade" name="idade" type="number" ref={inputAge} />
        <input placeholder="Email" name="email" type="email" ref={inputEmail} />
        <button type="button" onClick={editingUserId ? editUsers : creatUsers}>
          {editingUserId ? "Atualizar" : "Cadastrar"}
        </button>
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
            <button
              className="delete-button"
              onClick={() => deleteUsers(user.id)}
            >
              <FaTrash />
            </button>
            <button className="edit-button" onClick={() => startEditing(user)}>
              <FaEdit />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Home;
