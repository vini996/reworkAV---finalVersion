# PRODUCT.md — Aventura Rincón Ecolodge

## Visão geral
Reconstrução do site da Aventura Rincón Ecolodge, um ecolodge off-grid na Península de Samaná, República Dominicana. Site multi-página, vanila (HTML/CSS/JS sem frameworks), tema natureza, com foco em hospedagem consciente e sustentabilidade.

## Objetivo
- Apresentar as 8 cabanas off-grid do ecolodge
- Permitir reserva por formulário (mailto)
- Exibir localização no mapa com rota de carro e opções de transporte público
- Galeria de fotos reais do local com carrossel animado e lightbox

## Stack
- HTML5, CSS3, Vanilla JS (sem frameworks)
- CSS custom properties (design tokens)
- Google Fonts: Arbutus Slab (títulos), Lato (corpo)
- OpenStreetMap (mapa e rotas, sem API key)
- Formulários via `mailto:`

## Páginas
| Página | Conteúdo principal |
|--------|-------------------|
| `index.html` | Home: hero com vídeo, mapa + como chegar, resumo sobre, preview de cabanas (4 cards), preview da galeria (carrossel 3 slides), modal |
| `sobre.html` | Sobre: hero com vídeo + 6 cards de valores |
| `cabanas.html` | Cabanas: 8 cards com tilt 3D, botão reservar |
| `galeria.html` | Galeria: carrossel animado (3 slides) + 4 tilt cards de destaque + modal lightbox |
| `contato.html` | Contato: formulário mailto, telefone, e-mail, endereço, rota carro (OSM), transporte público Caribe Tours + ASOTRAPUSA |
| `reservas.html` | Reservas: formulário (nome, e-mail, datas, cabana, hóspedes, mensagem) via mailto |

## Assets reais (baixados de aventurarinconecolodge.com)
- Vídeo: `assets/video/AREINTRO2306-1.mp4` (25 MB, otimizado com ffmpeg)
- Logos: `logo-32.png`, `logo-192.png`, `logo-270.png`, `logo-full-1024.png`
- Cabanas: `assets/cabanas/cab-1..9.jpg` (9 fotos reais)
- Galeria: `assets/galeria/gal-1..20.jpg` (19/20 fotos reais; gal-14 falhou no download)
- Áudio: `assets/audio/ARE-HOMEintroVideo-720p.wav` e `.mp3`

## Funcionais
- Navbar sticky com logo fixo; fundo escurece ao rolar; menu sempre visível
- Reveal on scroll (IntersectionObserver, 250ms, translateY(16px))
- Magnetic button CTAs (:active scale 0.97)
- Carrossel com auto-advance (3000 ms padrão), botões Pausar/Rápido/Lento, setas e pontos
- Tilt cards 3D em cabanas e destaques da galeria
- Modal lightbox (clique para ampliar, ESC, clique fora, clique em X)
- prefers-reduced-motion desativa animações
- Hover effects gated por `@media (hover: hover) and (pointer: fine)`

## Pendentes
- Verificação visual renderizada no navegador
- criar DESIGN.md (arquivo de documentação de design)