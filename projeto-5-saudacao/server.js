
const express = require('express');
const app = express();

app.get('/saudacao/:nome', (req, res) => {
    const nome = req.params.nome;
    const hora = Number(req.query.hora);

    if (req.query.hora === undefined ||
        req.query.hora.trim() === '' ||
        !Number.isInteger(hora) || hora < 0 || hora > 23) {
        return res.send('Hora inválida');
    }

    let saudacao;

    if (hora >= 5 && hora < 12) {
        saudacao = 'Bom dia';
    } else if (hora >= 12 && hora < 18) {
        saudacao = 'Boa tarde';
    } else {
        saudacao = 'Boa noite';
    }

    res.send(`${saudacao}, ${nome}!`);
});

app.listen(3005, () => {
    console.log('Projeto 5 rodando na porta 3005');
});
