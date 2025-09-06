const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

app.use(cors());

// Cargar JSON
const jugadoresPorClub = require('./jugadores.json');

// Combinar todos los jugadores en un solo array con el nombre del club
const jugadores = Object.entries(jugadoresPorClub).flatMap(([club, listaJugadores]) =>
  listaJugadores.map(j => ({ ...j, club }))
);

app.get('/jugadores', (req, res) => {
  res.json(jugadores);
});

app.listen(port, () => {
  console.log(`Servidor escuchando en http://localhost:${port}`);
});
