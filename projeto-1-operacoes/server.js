
const express = require('express');
const app = express();

app.get('/soma/:numUm/:numDois', (req, res) => {
    const numUm = Number(req.params.numUm);
    const numDois = Number(req.params.numDois);

    if (!Number.isFinite(numUm) || !Number.isFinite(numDois))
        return res.send('Números inválidos');

    res.send(`Resultado da soma: ${numUm + numDois}`);
});

app.get('/subtracao/:numUm/:numDois', (req, res) => {
    const numUm = Number(req.params.numUm);
    const numDois = Number(req.params.numDois);

    if (!Number.isFinite(numUm) || !Number.isFinite(numDois))
        return res.send('Números inválidos');

    res.send(`Resultado da subtração: ${numUm - numDois}`);
});

app.get('/multiplicacao/:numUm/:numDois', (req, res) => {
    const numUm = Number(req.params.numUm);
    const numDois = Number(req.params.numDois);

    if (!Number.isFinite(numUm) || !Number.isFinite(numDois))
        return res.send('Números inválidos');

    res.send(`Resultado da multiplicação: ${numUm * numDois}`);
});

app.get('/divisao/:numUm/:numDois', (req, res) => {
    const numUm = Number(req.params.numUm);
    const numDois = Number(req.params.numDois);

    if (!Number.isFinite(numUm) || !Number.isFinite(numDois))
        return res.send('Números inválidos');

    if (numDois === 0)
        return res.send('Erro: divisão por zero');

    res.send(`Resultado da divisão: ${numUm / numDois}`);
});

app.listen(3001, () => {
    console.log('Projeto 1 rodando na porta 3001');
});
