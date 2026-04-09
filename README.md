Introdução
Esta documentação ajudará você a se familiarizar com os recursos da API de Contatos e mostrará como fazer diferentes consultas, para que você possa aproveitá-la ao máximo.

A API vai permitir você gerenciar contatos organizados em grupos, suportando operações de listagem, criação, atualização e remoção.

Get
Traz o caminho do grupo especificos contatos Professores e Aluno
Resposta 202 OK
http://localhost:3000/contatos/professores
[
    {
        "nome": "Jorge Carneiro",
        "telefone": "199999999"
    }
]

http://localhost:3000/contatos/alunos
[
    {
        "nome": "Maria Silva",
        "telefone": "19982643333"
    },
    {
        "nome": "Carlos Pereira",
        "telefone": "19982633333"
    }
]
Resposta 404 
{ "error": "Grupo não encontrado" }

