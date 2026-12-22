// Comprime os vídeos de assets/momentos SEM alterar os originais e cria uma imagem de capa de cada um.
// Saída:  assets/videos-otimizados   (mesmos nomes, formato MP4)
//         assets/momentos-posters    (capa .jpg com o mesmo nome do vídeo)
// Requer o ffmpeg instalado:  winget install Gyan.FFmpeg   (depois feche e abra o terminal)
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const ENTRADA = path.join(__dirname, 'assets', 'momentos');
const SAIDA = path.join(__dirname, 'assets', 'videos-otimizados');
const CAPAS = path.join(__dirname, 'assets', 'momentos-posters');
const LADO_MAX = 1280;  // maior lado em pixels
const CRF = 27;         // 23 = melhor qualidade e maior arquivo; 30 = menor arquivo

if (spawnSync('ffmpeg', ['-version']).error) {
  console.log('ffmpeg não encontrado. Instale com:  winget install Gyan.FFmpeg\nDepois FECHE e abra o terminal e rode de novo.');
  process.exit(1);
}
fs.mkdirSync(SAIDA, { recursive: true });
fs.mkdirSync(CAPAS, { recursive: true });

const escala = `scale='if(gt(iw,ih),min(${LADO_MAX},iw),-2)':'if(gt(iw,ih),-2,min(${LADO_MAX},ih))'`;
const mb = (n) => (n / 1048576).toFixed(1);
const videos = fs.readdirSync(ENTRADA).filter((f) => /\.(mp4|mov|webm)$/i.test(f)).sort();
let antes = 0, depois = 0, i = 0;

for (const nome of videos) {
  i++;
  const origem = path.join(ENTRADA, nome);
  const destino = path.join(SAIDA, nome);
  const capa = path.join(CAPAS, nome.replace(/\.[^.]+$/, '.jpg'));

  const r = spawnSync('ffmpeg', ['-y', '-v', 'error', '-i', origem, '-vf', escala, '-c:v', 'libx264',
    '-crf', String(CRF), '-preset', 'medium', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '96k',
    '-movflags', '+faststart', destino]);
  spawnSync('ffmpeg', ['-y', '-v', 'error', '-ss', '0.5', '-i', origem, '-frames:v', '1',
    '-vf', "scale='if(gt(iw,ih),min(640,iw),-2)':'if(gt(iw,ih),-2,min(640,ih))'", '-q:v', '5', capa]);
  if (!fs.existsSync(capa)) // vídeo muito curto: pega o primeiro quadro
    spawnSync('ffmpeg', ['-y', '-v', 'error', '-i', origem, '-frames:v', '1', '-q:v', '5', capa]);

  const tam = fs.statSync(origem).size;
  if (r.status !== 0 || !fs.existsSync(destino) || fs.statSync(destino).size >= tam) fs.copyFileSync(origem, destino);
  const final = fs.statSync(destino).size;
  antes += tam; depois += final;
  console.log(`[${i}/${videos.length}] ${nome}: ${mb(tam)} MB -> ${mb(final)} MB`);
}
console.log(`\n${videos.length} vídeos: ${mb(antes)} MB -> ${mb(depois)} MB`);
