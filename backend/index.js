const express = require('express')
const sequelize = require('./database/db')
const cors = require('cors');
const livroController = require('./controller/LivroController')

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cors());

app.use('/livros', livroController);

async function startServer() {
    try{
        await sequelize.authenticate();
        console.log('Conexão com MySQL estabelecida com sucesso.');

        await sequelize.sync();

        app.listen(PORT, () => {
            console.log(`Servidor rodando na porta ${PORT}`);
        });
    }catch (err){
        console.log('Erro ao iniciar o servidor:', err);
    }
}

startServer();
