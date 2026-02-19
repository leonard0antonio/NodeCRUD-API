import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';

// Inicializa o Prisma Client
const prisma = new PrismaClient();

// Configurações do Express
const app = express();
app.use(express.json());
// Habilita o CORS para permitir requisições do frontend
app.use(cors());

// Rota para obter todos os usuários
app.get('/usuarios', async (req, res) => {

  const users = await prisma.user.findMany();
  res.status(200).json(users);
});

// Cria um novo usuário
app.post('/usuarios', async (req, res) => {
  try {
    await prisma.user.create({
      data: {
        name: req.body.name,
        email: req.body.email,
        age: Number(req.body.age) 
      }
    });

    res.status(201).json({ message: "Usuário criado com sucesso" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

// Atualiza um usuário existente
app.put('/usuarios/:id', async (req, res) => {
  await prisma.user.update({
    where: {

      id: req.params.id
    },
    data: {
      name: req.body.name,
      email: req.body.email,
      age: req.body.age
    }
  });

  res.status(201).json({ message: "Usuário atualizado com sucesso" });
});

// Deleta um usuário
app.delete('/usuarios/:id', async (req, res) => {
  await prisma.user.delete({
    where: {
      id: req.params.id
    }
  })

  res.status(200).json({ message: "Usuário deletado com sucesso" });
});


app.listen(3000, () => console.log("Servidor rodando na porta 3000"));