const express = require("express");
const cors = require("cors");
const axios = require("axios");
const fs = require("fs");
const path = require("path");
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/api/movies", async (req, res) => {
  try {
    const response = await axios.get("https://api.tvmaze.com/shows");

    const movies = response.data.slice(0, 50).map((show) => ({
      id: show.id,
      title: show.name,
      image: show.image ? show.image.medium : null,
      summary: show.summary,
      rating: show.rating ? show.rating.average : null,
    }));

    res.json(movies);
  } catch (error) {
    console.error("Erro ao buscar filmes:", error.message);
    res.status(500).json({ error: "Erro ao buscar filmes" });
  }
});

app.get("/api/movies/search", async (req, res) => {
  try {
    const query = req.query.q;
    if (!query) {
      return res.status(400).json({ error: "Query parameter 'q' is required" });
    }
    const response = await axios.get(
      `https://api.tvmaze.com/search/shows?q=${query}`,
    );

    const movies = response.data.map((item) => ({
      id: item.show.id,
      title: item.show.name,
      image: item.show.image ? item.show.image.medium : null,
      summary: item.show.summary,
      rating: item.show.rating ? item.show.rating.average : null,
    }));

    res.json(movies);
  } catch (error) {
    console.error("Erro ao pesquisar filmes:", error.message);
    res.status(500).json({ error: "Erro ao pesquisar filmes" });
  }
});

const usersFilePath = path.join(__dirname, "users.json");

const getUsers = () => {
  if (!fs.existsSync(usersFilePath)) {
    fs.writeFileSync(usersFilePath, JSON.stringify([]));
  }
  const fileContent = fs.readFileSync(usersFilePath, "utf8");
  return fileContent ? JSON.parse(fileContent) : [];
};

const saveUsers = (users) => {
  fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2));
};

app.post("/api/register", (req, res) => {
  const { nome, email, senha } = req.body;

  if (!nome || !email || !senha) {
    return res
      .status(400)
      .json({ error: "Nome, email e senha são obrigatórios." });
  }

  const users = getUsers();

  const emailExists = users.some((user) => user.email === email);

  if (emailExists) {
    return res.status(400).json({ error: "Email já cadastrado." });
  }

  users.push({ nome, email, senha });
  saveUsers(users);

  res.status(201).json({ message: "Usuário cadastrado com sucesso!" });
});

app.post("/api/login", (req, res) => {
  const { email, senha } = req.body;

  if (!email || !senha) {
    return res.status(400).json({ error: "Email e senha são obrigatórios." });
  }

  const users = getUsers();

  const foundUser = users.find(
    (user) => user.email === email && user.senha === senha
  );

  if (foundUser) {
    res.json({ message: "Login realizado com sucesso!", user: { nome: foundUser.nome, email: foundUser.email } });
  } else {
    res.status(401).json({ error: "Credenciais inválidas." });
  }
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
