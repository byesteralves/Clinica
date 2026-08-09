const express = require('express');

const app = express();
const PORT = 3001;

app.use(express.json());

const pets = [];

app.get('/', (req, res) => {
    res.send('API da Clínica Veterinária em funcionamento.');
});

app.post('/pets', (req, res) => {
    const { nome, especie, raca, idade, tutor } = req.body;

    if (!nome || !especie || !raca || idade === undefined || !tutor) {
        return res.status(400).json({
            mensagem: 'Todos os campos são obrigatórios.'
        });
    }

    const novoPet = {
        id: pets.length + 1,
        nome,
        especie,
        raca,
        idade,
        tutor
    };

    pets.push(novoPet);

    res.status(201).json({
        mensagem: 'Pet cadastrado com sucesso!',
        pet: novoPet
    });
});

app.get('/pets', (req, res) => {
    res.json(pets);
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
