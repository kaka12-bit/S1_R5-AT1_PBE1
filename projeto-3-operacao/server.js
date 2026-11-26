
const express = require('express');
const app = express();

app.get('/operacao/:tipo', (req, res) => {
    const tipo = req.params.tipo;
    const numUm = req.query.numUm;
    const numDois = req.query.numDois;

    const n1 = Number(numUm);
    const n2 = Number(numDois);

    if (numUm === undefined || numDois === undefined ||
        numUm.trim() === '' || numDois.trim() === '' ||
        !Number.isFinite(n1) || !Number.isFinite(n2)) {
        return res.send('Números inválidos');
    }

    let resultado;

    switch (tipo) {
        case 'soma':
            resultado = n1 + n2;
            break;
        case 'subtracao':
            resultado = n1 - n2;
            break;
        case 'multiplicacao':
            resultado = n1 * n2;
            break;
        case 'divisao':
            if (n2 === 0) return res.send('Erro: divisão por zero');
            resultado = n1 / n2;
            break;
        default:
            return res.send('Operação inválida');
    }

    res.send(`Resultado: ${resultado}`);
});

app.listen(3003, () => {
    console.log('Projeto 3 rodando na porta 3003');
});
