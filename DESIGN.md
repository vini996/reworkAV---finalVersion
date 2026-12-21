# DESIGN.md — Aventura Rincón Ecolodge

## Tokens de design (`:root`)

### Cores
| Token | Valor | Uso |
|-------|-------|-----|
| `--color-olive` | `#283D2E` | Olive — verde floresta principal; títulos, botões CTA, fundo rodapé escuro |
| `--color-olive-dark` | `#1e2d24` | Fundo do rodapé |
| `--color-sage` | `#68785B` | Sage — verde suave; hover de links, acentos |
| `--color-sand` | `#A9AD8C` | Sand — areia clara; bordas, tags |
| `--color-areia` | `#E8DFC9` | Areia — base neutra; pontos do carrossel, fundo info-item |
| `--color-creme` | `#F7F4EC` | Creme — fundo quente do body |
| `--color-creme-escuro` | `#EDE3D2` | Seções pares (zebra) |
| `--color-texto` | `#283D2E` | Texto primário |
| `--color-texto-suave` | `#5b6b5f` | Texto secundário |
| `--color-branco` | `#ffffff` | Texto em fundos escuros |

### Efeitos
| Token | Valor |
|-------|-------|
| `--sombra-suave` | `0 10px 40px -12px rgba(40,61,46,0.35)` |
| `--sombra-hover` | `0 16px 52px -16px rgba(40,61,46,0.5)` |
| `--raio` | `18px` |
| `--ease-out` | `cubic-bezier(0.23, 1, 0.32, 1)` |
| `--ease-in-out` | `cubic-bezier(0.77, 0, 0.175, 1)` |
| `--transicao` | `0.2s var(--ease-out)` |
| `--transicao-lenta` | `0.45s var(--ease-out)` |
| `--transicao-modal` | `0.4s var(--ease-out)` |
| `--fonte-titulo` | `'Arbutus Slab', serif` |
| `--fonte-texto` | `'Lato', sans-serif` |
| `--altura-nav` | `72px` |

## Tipografia
- Títulos (h1–h4): Arbutus Slab, serif
- Corpo: Lato, sans-serif
- h1 hero: `clamp(2.4rem, 6vw, 4.4rem)`, peso 700, line-height 1.12
- h2 seção: `clamp(2rem, 4.5vw, 3rem)`, centro
- p corpo: `1rem`, line-height 1.6

## Componentes

### Navbar sticky
- Fixo no topo, altura 72px (64px mobile)
- Logo fixo (não some ao rolar)
- Fundo: creme translúcido (72px) → olive escuro ao rolar (`.scrolled`)
- backdrop-filter: blur(16px)
- Links: hover gated por pointer: fine; underline animado por `::after` (width 0→100%)
- Botão Book Now: olive, :active scale(0.97)

### Magnetic button (`.magnetic-btn`)
- Olive, padding 16px 34px, border-radius 50px, fonte Arbutus Slab
- Hover: sage + sombra hover; :active scale(0.97)
- Brilho linear-gradient sobre `:hover::before`

### Scroll reveal (`.reveal`)
- opacity 0 + translateY(16px) → visível em 250ms ease-out
- Delays: 0.08s / 0.16s / 0.24s (delay-1/2/3)
- IntersectionObserver threshold 0.12, observe once

### Carrossel (`.carrossel`)
- Track com `translateX`, aspect-ratio 16/9, fundo olive
- Auto-advance padrão 3000 ms; controles Pausar (0) / Rápido (3000) / Lento (6000)
- Setas prev/next, pontos ativos (sage, scale 1.3)
- Pausa no mouseenter, retoma no mouseleave
- Slide ativo: img opacity 1, scale 1.05

### Tilt card (cabanas e destaques)
- transform-style: preserve-3d, perspective 1000px
- rotateX/rotateY baseada na posição do mouse (±6deg)
- Brilho overlay ao hover

### Modal lightbox (`.modal`)
- Overlay rgba(15,20,16,0.92), 400ms ease-out
- Conteúdo escala 0.95→1
- Fecha com X, clique fora, ESC
- body overflow hidden enquanto aberto

### Formulários (contato / reservas)
- mailto:, inputs com border-radius 12px, fundo creme, focus com border sage
- Botão submit magnetic-btn

### Rodapé (`.rodape`)
- Fundo olive-dark, texto areia
- Grid 4 colunas (1 col mobile)
- Logo + navegação + contato + redes sociais

## Responsividade
- Breakpoints: 860px (grid 2→1 col), 600px (info-viagem 1 col), 560px (navbar menor, menu oculto mobile)
- organic-shapes em vw, escalam com viewport
- `@media (hover: hover) and (pointer: fine)` para efeitos de hover

## Acessibilidade
- prefers-reduced-motion: reduce → animações duram 0.01ms, organic shapes paradas
- Hover apenas em dispositivos com hover real
- ARIA labels nos botões do carrossel e pontos
- `loading="lazy"` no iframe do mapa

## Pendentes de design
- Verificação visual renderizada no navegador (não é possível abrir navegador neste ambiente)