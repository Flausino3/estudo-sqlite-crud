const express = require('express');
const cors = require('cors')
const sequelize = require('./config/database');
const userRoutes = require('./routes/userRoutes');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use('/api', userRoutes);

sequelize.sync().then(()=>{

    console.log("Banco de dados sicronizado");
    app.listen(PORT, ()=>{
        console.log(`Servidor rodando em http://localhost:${PORT}`)
    });

});