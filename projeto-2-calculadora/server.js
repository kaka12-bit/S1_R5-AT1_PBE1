
const express = require('express');
const app = express();

app.get('/calculadora', (req, res) => {
    const { operacao, numUm, numDois } = req.query;

    const n1 = Number(numUm);
    const n2 = Number(numDois);

    if (numUm === undefined || numDois === undefined ||
        numUm.trim() === '' || numDois.trim() === '' ||
        !Number.isFinite(n1) || !Number.isFinite(n2)) {
        return res.send('Números inválidos');
    }

    let resultado;

    switch (operacao) {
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

app.listen(3002, () => {
    console.log('Projeto 2 rodando na porta 3002');
});
