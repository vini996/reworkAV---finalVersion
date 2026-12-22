/* Envío por WhatsApp: abre el chat con el mensaje ya escrito con los datos del formulario.
   Cambia SOLO este número (código del país + número, sin + ni espacios). */
var WHATSAPP_NUMERO = '18097070434';

(function () {
  'use strict';
  function abrirWhatsApp(lineas) {
    var texto = lineas.filter(function (l) { return l; }).join('\n');
    var url = 'https://wa.me/' + WHATSAPP_NUMERO + '?text=' + encodeURIComponent(texto);
    var w = window.open(url, '_blank', 'noopener');
    if (!w) window.location.href = url;
  }
  function v(form, n) { return (form.elements[n] && form.elements[n].value || '').trim(); }
  function linea(etiqueta, valor) { return valor ? etiqueta + ': ' + valor : ''; }
  function aviso(form, msg) {
    var s = document.getElementById('status-reservas');
    if (s) { s.style.display = 'block'; s.textContent = msg; s.style.background = 'rgba(40,61,46,0.95)'; s.style.color = '#fff'; }
    else if (form.reportValidity) form.reportValidity();
  }

  // Enlaces con data-whatsapp: usan el número de arriba
  document.querySelectorAll('[data-whatsapp]').forEach(function (a) {
    a.href = 'https://wa.me/' + WHATSAPP_NUMERO + '?text=' + encodeURIComponent(a.getAttribute('data-whatsapp'));
  });

  var reservas = document.getElementById('form-reservas');
  if (reservas) reservas.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!v(reservas, 'nome') || !v(reservas, 'email') || !v(reservas, 'telefone')) {
      aviso(reservas, 'Completa nombre, correo y teléfono (obligatorios).'); return;
    }
    abrirWhatsApp([
      'Hola, quisiera consultar disponibilidad en Aventura Rincón Ecolodge.',
      linea('Nombre', v(reservas, 'nome')),
      linea('Correo', v(reservas, 'email')),
      linea('Teléfono', v(reservas, 'telefone')),
      linea('Cabaña de interés', v(reservas, 'cabana')),
      linea('Fecha de entrada', v(reservas, 'checkin')),
      linea('Huéspedes', v(reservas, 'hospedes')),
      linea('Mensaje', v(reservas, 'mensagem'))
    ]);
    aviso(reservas, 'Abriendo WhatsApp… Envía el mensaje para que nuestro equipo te responda.');
  });

  var contacto = document.getElementById('form-contato');
  if (contacto) contacto.addEventListener('submit', function (e) {
    e.preventDefault();
    abrirWhatsApp([
      'Hola, les escribo desde el sitio web de Aventura Rincón Ecolodge.',
      linea('Nombre', v(contacto, 'nombre')),
      linea('Correo', v(contacto, 'email')),
      linea('Teléfono', v(contacto, 'telefono')),
      linea('Asunto', v(contacto, 'asunto')),
      linea('Mensaje', v(contacto, 'mensaje'))
    ]);
  });
})();
