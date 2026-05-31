const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

const games = [
  { id: 'snake', title: 'Snake', icon: '🐍', desc: 'Makan apel, jangan nabrak tembok!', category: 'Arcade', plays: 12840 },
  { id: 'tetris', title: 'Tetris', icon: '🟦', desc: 'Susun balok dengan sempurna!', category: 'Puzzle', plays: 9320 },
  { id: 'flappy', title: 'Flappy Bird', icon: '🐦', desc: 'Terbang melewati pipa tanpa nabrak!', category: 'Arcade', plays: 15600 },
  { id: 'memory', title: 'Memory Match', icon: '🃏', desc: 'Temukan pasangan kartu yang sama!', category: 'Puzzle', plays: 7810 },
  { id: 'pong', title: 'Pong', icon: '🏓', desc: 'Klasik! Jaga bola agar tidak lewat!', category: '2 Player', plays: 6540 },
  { id: 'whack', title: 'Whack-a-Mole', icon: '🔨', desc: 'Pukul tikus sebelum dia kabur!', category: 'Arcade', plays: 11230 },
  { id: '2048', title: '2048', icon: '🔢', desc: 'Gabungkan angka hingga 2048!', category: 'Puzzle', plays: 8900 },
  { id: 'breakout', title: 'Breakout', icon: '🧱', desc: 'Hancurkan semua bata dengan bola!', category: 'Arcade', plays: 5670 },
  { id: 'tictactoe', title: 'Tic Tac Toe', icon: '⭕', desc: 'Kalahkan lawan di papan 3x3!', category: '2 Player', plays: 4320 },
  { id: 'quiz', title: 'Quiz Indonesia', icon: '🧠', desc: 'Uji pengetahuanmu tentang Indonesia!', category: 'Trivia', plays: 9870 },
];

app.get('/', (req, res) => res.render('home', { games }));
app.get('/game/:id', (req, res) => {
  const game = games.find(g => g.id === req.params.id);
  if (!game) return res.redirect('/');
  res.render('game', { game, games });
});
app.get('/leaderboard', (req, res) => res.render('leaderboard', { games }));

app.listen(PORT, () => console.log(`🎮 GameKeren running on port ${PORT}`));
