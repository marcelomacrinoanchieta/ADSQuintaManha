const app = require('express')();

app.get('/ola', (req,res) => {
    res.json({msg: 'Olá!'});
})

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
})