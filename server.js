//Importa o express (framework para apis)
const express = require('express');
//Importa o fs (file system, para ler e escrever arquivos)
const fs = require('fs');
const { parse } = require('path');
//Cria uma instância do express
const app = express();

// Define a porta onde a API vai rodar
const PORT = 3000;
//Configura o express para usar JSON
app.use(express.json());
//Rota para obter todos os contato
const ARQUIVO =  'contatos.json';
//Inicio das funções
function lerDados() {
    const dados = fs.readFileSync(ARQUIVO, 'utf-8');
    //Converter o Json para objeto JS
    return JSON.parse(dados);
}

function salvarDados(dados) {
    //Converter o objeto JS para Json
    fs.writeFileSync(ARQUIVO, JSON.stringify(dados, null, 2)); //Null e 2 para formatar o JSON com indentação de 2 espaços

}

//Rota  GET para obter todos os contatos
app.get('/contatos/:grupo', (req, res) => {
    const grupo = req.params.grupo;
    const dados = lerDados();

    //Verificar se o grupo existe
    if (!dados[grupo]) {
        return res.status(404).json({ error: 'Grupo não encontrado' });
    }
    res.json(dados[grupo]);
});
//Rota POST para adicionar um novo contato
app.post('/contatos/:grupo', (req, res) => {
    const grupo = req.params.grupo;
    const novoContato = req.body;
    const dados = lerDados();
    //Verificar se o grupo existe
    if (!dados[grupo]) {
        return res.status(404).json({ error: 'Grupo não encontrado' });
    }
    //Criando obrigatório para o nome do contato e telefone
    if (!novoContato.nome || !novoContato.telefone) {
        return res.status(400).json({ error: 'Nome e telefone são obrigatórios' });
    }
    //Adicionar o novo contato ao grupo
    dados[grupo].push({nome, telefone});
    //Salvar os dados atualizados no arquivo
    salvarDados(dados);
    res.status(201).json({ message: 'Contato adicionado com sucesso', contato: {nome, telefone}});
});

//Rota Put para atualizar um contato existente
app.put('/contatos/:grupo/:nome', (req, res) => {
    const grupo = req.params.grupo;
    const index = parseInt(req.params.nome);
    const {nome, telefone} = req.body;
    
    const dados = lerDados();
    //Verificar se o grupo existe
    if (!dados[grupo]) {
        return res.status(404).json({ error: 'Grupo não encontrado' });
    }
    //Verificar se o contato existe
    if (index < 0 || index >= dados[grupo].length) {
        return res.status(404).json({ error: 'Contato não encontrado' });
    }
    //Atualizar o contato
    dados[grupo][index] = {nome, telefone};
    //Salvar os dados atualizados no arquivo
    salvarDados(dados);
    res.json({ message: 'Contato atualizado com sucesso',contato: dados[grupo][index]});

});

// rota DELETE para remover um contato
app.delete('/contatos/:grupo/:nome', (req, res) => {
    const grupo = req.params.grupo;
    const index = parseInt(req.params.nome);
    const dados = lerDados();
    //Verificar se o grupo existe
    if (!dados[grupo]) {
        return res.status(404).json({ error: 'Grupo não encontrado' });
    }
    //Verificar se o contato existe
    if (index < 0 || index >= dados[grupo].length) {
        return res.status(404).json({ error: 'Contato não encontrado' });
    }
    //Remover o contato do grupo
    const removido = dados[grupo].splice(index, 1);
    //Salvar os dados atualizados no arquivo
    salvarDados(dados);
    res.json({ message: 'Contato removido com sucesso', contato: removido });
});

//Inicia o servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
