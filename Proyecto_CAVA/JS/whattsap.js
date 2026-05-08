
// --- CHATBOT ---

const btnChatbot    = document.getElementById('btn-chatbot');
const chatbotPanel  = document.getElementById('chatbot-panel');
const chatbotCerrar = document.getElementById('chatbot-cerrar');
const chatbotMsgs   = document.getElementById('chatbot-mensajes');
const chatbotInput  = document.getElementById('chatbot-input');
const chatbotEnviar = document.getElementById('chatbot-enviar');

if (btnChatbot) {
  let chatAbierto = false;

  function toggleChatbot() {
    chatAbierto = !chatAbierto;
    chatbotPanel.classList.toggle('abierto', chatAbierto);
    btnChatbot.setAttribute('aria-expanded', String(chatAbierto));
    chatbotPanel.setAttribute('aria-hidden', String(!chatAbierto));
    if (chatAbierto) setTimeout(function() { chatbotInput.focus(); }, 300);
  }

  btnChatbot.addEventListener('click', toggleChatbot);
  chatbotCerrar.addEventListener('click', toggleChatbot);

  var respuestas = [
    { palabras: ['hola', 'buenas', 'buenos', 'saludos'],
      texto: '¡Hola! Bienvenido a Chocotejas CAVA. ¿Cómo puedo ayudarte el dia de hoy?' },
    { palabras: ['choco', 'chocotejas', 'chocolate', 'chocos'],
      texto: 'Ofrecemos gran variedad de chocotejas. ¿Te interesa alguno?' },
    { palabras: ['precio', 'costo', 'promos', 'inversion', 'pago'],
      texto: 'Los precios varían según nuestras presentaciones?' },
    { palabras: ['horario', 'hora', 'cuando', 'disponib', 'fecha'],
      texto: 'Nuestro horario de atencion varia segun nuestros locales?' },
    { palabras: ['inscrib', 'registr', 'empezar'],
      texto: '¡Genial! Para inscribirte puedes contactarnos por WhatsApp o dejarnos tu correo.' },
    { palabras: ['whatsapp', 'contacto', 'llamar', 'telefono'],
      texto: 'Puedes escribirnos por WhatsApp usando el botón verde en la esquina inferior derecha.' },
    { palabras: ['gracias', 'perfecto', 'excelente', 'genial', 'ok'],
      texto: '¡Con gusto! ¿Hay algo más en lo que pueda ayudarte?' }
  ];

  function obtenerRespuesta(texto) {
    var lower = texto.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    for (var i = 0; i < respuestas.length; i++) {
      for (var j = 0; j < respuestas[i].palabras.length; j++) {
        if (lower.includes(respuestas[i].palabras[j])) return respuestas[i].texto;
      }
    }
    return 'Para una atención personalizada, contáctanos por WhatsApp y te responderemos enseguida.';
  }

  function agregarMensaje(texto, tipo) {
    var div = document.createElement('div');
    div.className = 'chatbot-msg ' + tipo;
    div.textContent = texto;
    chatbotMsgs.appendChild(div);
    chatbotMsgs.scrollTop = chatbotMsgs.scrollHeight;
  }

  function enviarMensaje() {
    var texto = chatbotInput.value.trim();
    if (!texto) return;
    agregarMensaje(texto, 'usuario');
    chatbotInput.value = '';
    setTimeout(function() { agregarMensaje(obtenerRespuesta(texto), 'bot'); }, 700);
  }

  chatbotEnviar.addEventListener('click', enviarMensaje);
  chatbotInput.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') enviarMensaje();
  });
}
