/**
 * Aventura Rincón Ecolodge — Backend do formulário de reservas (lead / contato)
 *
 * Endpoint: POST /api/reservas
 * Envia os dados como solicitação de contato para hola@aventurarinconecolodge.com
 * Credenciais via variáveis de ambiente (nunca no frontend).
 * Funciona como canal de captação de interessados — a equipe entrará em contato
 * por e-mail ou WhatsApp. O site não consulta disponibilidade nem confirma reserva.
 */
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import { body, validationResult } from 'express-validator';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.set('trust proxy', 1); // IP real atrás do proxy da hospedagem
app.use(helmet({ contentSecurityPolicy: false })); // o CSP padrão bloqueia scripts inline e o mapa

// Entrega o site: só as pastas e arquivos públicos (nunca .env nem server.js)
app.use('/assets', express.static('assets'));
app.use('/fotos', express.static('fotos'));
const publicos = ['index', 'nosotros', 'cabanas', 'galeria', 'voluntarios', 'contacto', 'reservas']
  .map((p) => p + '.html').concat('style.css', 'script.js', 'momentos-lista.js');
app.get('/', (req, res) => res.sendFile('index.html', { root: '.' }));
publicos.forEach((f) => app.get('/' + f, (req, res) => res.sendFile(f, { root: '.' })));
app.use(cors());
app.use(express.json({ limit: '50kb' }));

// Rate limit: máximo 5 requisições por IP a cada 10 minutos (anti-spam)
app.use('/api/reservas', rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 5,
  message: { erro: 'Muitas tentativas. Tente novamente em 10 minutos.' }
}));

// Validação: nome, e-mail e telefone são obrigatórios; demais opcionais
const validacoes = [
  body('nome').trim().notEmpty().withMessage('Nome é obrigatório'),
  body('email').isEmail().normalizeEmail().withMessage('E-mail inválido'),
  body('telefone').trim().notEmpty().withMessage('Telefone é obrigatório'),
  body('cabana').optional().trim(),
  body('checkin').optional().trim(),
  body('hospedes').optional().isInt({ min: 1 }).withMessage('Número de hóspedes inválido'),
  body('mensagem').optional().trim().isLength({ max: 2000 }).withMessage('Mensagem muito longa')
];

app.post('/api/reservas', validacoes, async (req, res) => {
  const erros = validationResult(req);
  if (!erros.isEmpty()) {
    return res.status(400).json({ erro: 'Preencha os campos obrigatórios corretamente.', detalhes: erros.array() });
  }

  const { nome, email, telefone, cabana, checkin, hospedes, mensagem } = req.body;

  // Transporte SMTP (credenciais apenas no servidor, via variáveis de ambiente)
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });

  try {
    await transporter.sendMail({
      from: process.env.FROM_EMAIL || process.env.SMTP_USER,
      to: process.env.TO_EMAIL || 'hola@aventurarinconecolodge.com',
      replyTo: email,
      subject: `Solicitação de contato - Aventura Rincón Ecolodge (${nome})`,
      text: `
Nova solicitação de contato — Aventura Rincón Ecolodge

Nome: ${nome}
E-mail: ${email}
Telefone: ${telefone}
Cabana de interesse: ${cabana || '—'}
Período desejado: ${checkin || '—'}
Número de hóspedes: ${hospedes || '—'}
Mensagem: ${mensagem || '—'}
      `.trim(),
      html: `
        <h2>Nova solicitação de contato — Aventura Rincón Ecolodge</h2>
        <table style="border-collapse:collapse;font-family:sans-serif;">
          <tr><td style="padding:6px 10px;border-bottom:1px solid #ddd;"><strong>Nome</strong></td><td style="padding:6px 10px;border-bottom:1px solid #ddd;">${nome}</td></tr>
          <tr><td style="padding:6px 10px;border-bottom:1px solid #ddd;"><strong>E-mail</strong></td><td style="padding:6px 10px;border-bottom:1px solid #ddd;">${email}</td></tr>
          <tr><td style="padding:6px 10px;border-bottom:1px solid #ddd;"><strong>Telefone</strong></td><td style="padding:6px 10px;border-bottom:1px solid #ddd;">${telefone}</td></tr>
          <tr><td style="padding:6px 10px;border-bottom:1px solid #ddd;"><strong>Cabana de interesse</strong></td><td style="padding:6px 10px;">${cabana || '—'}</td></tr>
          <tr><td style="padding:6px 10px;border-bottom:1px solid #ddd;"><strong>Período desejado</strong></td><td style="padding:6px 10px;">${checkin || '—'}</td></tr>
          <tr><td style="padding:6px 10px;border-bottom:1px solid #ddd;"><strong>Hóspedes</strong></td><td style="padding:6px 10px;">${hospedes || '—'}</td></tr>
          <tr><td style="padding:6px 10px;border-bottom:1px solid #ddd;"><strong>Mensagem</strong></td><td style="padding:6px 10px;">${mensagem || '—'}</td></tr>
        </table>
      `
    });

    return res.json({ ok: true, mensagem: 'Solicitação recebida com sucesso. Nossa equipe entrará em contato em breve.' });
  } catch (err) {
    console.error('Erro ao enviar e-mail:', err);
    return res.status(500).json({ erro: 'Não foi possível enviar a solicitação. Tente novamente.' });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor de contato rodando em http://localhost:${PORT}`);
});
