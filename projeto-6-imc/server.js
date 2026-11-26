
const express = require('express');
const app = express();

app.get('/imc', (req, res) => {
    const peso = Number(req.query.peso);
    const altura = Number(req.query.altura);

    if (req.query.peso === undefined ||
        req.query.altura === undefined ||
        req.query.peso.trim() === '' ||
        req.query.altura.trim() === '' ||
        !Number.isFinite(peso) ||
        !Number.isFinite(altura) ||
        peso <= 0 || altura <= 0) {
        return res.send('Peso ou altura inválidos');
    }

    const imc = peso / (altura * altura);

    let classificacao;

    if (imc < 18.5) {
        classificacao = 'Baixo peso';
    } else if (imc < 25) {
        classificacao = 'Peso normal';
    } else if (imc < 30) {
        classificacao = 'Sobrepeso';
    } else {
        classificacao = 'Obesidade';
    }

    res.send(`IMC: ${imc.toFixed(2)} - ${classificacao}`);
});

app.listen(3006, () => {
    console.log('Projeto 6 rodando na porta 3006');
});
