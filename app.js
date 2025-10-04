const expess = require('express');
const app = expess();
const PORT = 8081;
const fs = require("fs");

// Middleware para parsear JSON no corpo das requisições
app.use(expess.json());

const CAMINHO_ARQUIVO = "./produtos.json";

if(!fs.existsSync(CAMINHO_ARQUIVO)){
    fs.writeFileSync(CAMINHO_ARQUIVO,'[]');
}


app.post("/produtos", (req, res) => {
    try {
        const { nome,preco } = req.body;

        if (nome == "" || nome == undefined || preco == undefined || insNan(preco)) {
            return res.status(400).json({ message: "Campos obrigatórios não preechido." });
        }

        const data = fs.readFileSync(CAMINHO_ARQUIVO, "utf-8");
        let produtos = JSON.parse(data);

        const novoProduto = { id: produtos.length + 1, nome, preco };
        produtos.push(novoProduto);

        fs.writeFileSync(CAMINHO_ARQUIVO, JSON.stringify(produtos, null, 2));

    res.status(201).json({ message: `Produto ${nome} cadastrado com sucesso!`}
    );
    } catch (error) {
        console.error(`Erro ao cadastrar produto: ${error}`);
        res.status(500).json({ message: "Erro ao cadastrar produto." });
}
});


app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
