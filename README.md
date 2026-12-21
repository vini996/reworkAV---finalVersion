# Aventura Rincón Ecolodge

Site do ecolodge off-grid na Península de Samaná, República Dominicana. O conteúdo é em espanhol.

## Páginas

- Início (`index.html`)
- Nosotros (`nosotros.html`)
- Cabañas (`cabanas.html`)
- Galería (`galeria.html`), com os momentos em fotos e vídeos
- Voluntarios (`voluntarios.html`)
- Contacto (`contacto.html`)
- Reservas (`reservas.html`)

## Tecnologias

HTML, CSS e JavaScript no site. Node.js com Express e Nodemailer para o formulário de reservas.

## Rodar no computador

```bash
npm install
npm start
```

Antes, copie `.env.example` para `.env` e preencha os dados do e-mail. Depois abra http://localhost:3000.

**Nunca envie o arquivo `.env` para o GitHub.**

## Adicionar fotos e vídeos à galeria

1. Coloque os arquivos em `assets/momentos`.
2. No Windows, rode `gerar-momentos.bat`.
3. Faça o commit, incluindo o `momentos-lista.js`.

## Publicação (Render)

- Tipo: Web Service (Node)
- Build: `npm install`
- Start: `npm start`
- Variáveis: as mesmas do `.env.example`

No plano grátis, o Render bloqueia o envio por SMTP, então o formulário de reservas não envia e-mail.
