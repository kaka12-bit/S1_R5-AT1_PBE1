
const express = require('express');
const app = express();

app.get('/ano/:ano', (req, res) => {
    const ano = Number(req.params.ano);

    if (!Number.isInteger(ano) || ano <= 0)
        return res.send('Ano inválido');

    if ((ano % 4 === 0 && ano % 100 !== 0) || ano % 400 === 0) {
        res.send(`O ano ${ano} é bissexto`);
    } else {
        res.send(`O ano ${ano} não é bissexto`);
    }
});

app.listen(3004, () => {
    console.log('Projeto 4 rodando na porta 3004');
});
