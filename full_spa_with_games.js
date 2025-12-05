<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Full SPA Games</title>
<style>
body{font-family:Inter,sans-serif;background:#111;color:#e2e8f0;margin:0;padding:0;}
.nav{display:flex;gap:8px;padding:8px;background:#1f2937;}
.nav .btn{padding:6px 12px;border:none;border-radius:6px;background:#3b82f6;color:#fff;cursor:pointer;}
.nav .btn.active{background:#60a5fa;}
main{padding:16px;}
main>section{display:block;}
main>section.hidden{display:none;}
.btn{padding:6px 12px;border:none;border-radius:6px;background:#3b82f6;color:#fff;cursor:pointer;margin:2px;}
</style>
</head>
<body>
<div class="nav"></div>
<main>
  <section id="survival" class="card"> <h2>Survival Game</h2> <!-- Add Survival Game canvas and UI here --> </section>
  <section id="snake" class="card hidden"> <h2>Snake Game</h2> <!-- Add Snake canvas and UI here --> </section>
  <section id="tictactoe" class="card hidden"> <h2>Tic-Tac-Toe</h2> <!-- Add Tic-Tac-Toe UI here --> </section>
  <section id="tiktok" class="card hidden"> <h2>Mini TikTok</h2> <!-- Add Mini TikTok UI here --> </section>
  <section id="instagram" class="card hidden"> <h2>Mini Instagram</h2> <!-- Add Mini Instagram UI here --> </section>
  <section id="clash" class="card hidden"> <h2>Clash Royale Clone</h2> <!-- Add Clash Royale canvas and UI here --> </section>
</main>
<script src="full_spa_with_games.js"></script>
</body>
</html>
