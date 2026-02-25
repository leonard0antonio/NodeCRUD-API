import axios from "axios";

// const 'api': Cria e armazena uma instância personalizada do Axios.
const api = axios.create({
  baseURL: "http://localhost:3000"
});

export default api;