const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();

// 1. CONFIGURACIÓN DE SEGURIDAD (CORS) - Vital para quitar el error de la app
app.use(cors()); 
app.use(bodyParser.json());

// 2. CONFIGURACIÓN DEL MENSAJERO (GMAIL)
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'atzinariadna86@gmail.com', 
    pass: 'xdljpawqmanzzeea' // <-- Coloca aquí tu contraseña de aplicación
  }
});

// 3. RUTA PARA ENVIAR AVISOS DE LIBROS
app.post('/enviar-aviso', (req, res) => {
  const { titulo, mensaje, portadaUrl, destinatarios } = req.body;

  // Validación rápida
  if (!destinatarios || destinatarios.length === 0) {
    return res.status(400).send('No hay destinatarios en la lista');
  }

  const mailOptions = {
    from: '"Biblioteca Institucional 📚" <202120083@tese.edu.mx>',
    to: destinatarios.join(', '), // Une la lista de correos: "uno@ejemplo.com, dos@ejemplo.com"
    subject: `✨ Novedad Literaria: ${titulo}`,
    html: `
      <div style="font-family: 'Segoe UI', sans-serif; background-color: #fdfaf6; padding: 30px; text-align: center; border-radius: 20px; border: 2px solid #ffb3a7;">
        <h1 style="color: #ffb3a7; font-style: italic;">¡Nueva Adquisición!</h1>
        <img src="${portadaUrl}" style="width: 180px; border-radius: 10px; box-shadow: 0 4px 15px rgba(0,0,0,0.1); margin: 20px 0;">
        <h2 style="color: #8d7b78;">${titulo}</h2>
        <p style="color: #bcadaa; font-size: 16px; line-height: 1.5;">${mensaje}</p>
        <div style="margin-top: 25px; padding-top: 15px; border-top: 1px dashed #ffb3a7;">
          <p style="font-size: 12px; color: #bcadaa;">Módulo de Difusión - Biblioteca Universitaria</p>
        </div>
      </div>
    `
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.error('Error al enviar:', error);
      return res.status(500).send(error.toString());
    }
    console.log('✅ Correo enviado a:', destinatarios);
    res.status(200).send({ message: 'Aviso enviado con éxito', total: destinatarios.length });
  });
});

// 4. ENCENDER EL SERVIDOR
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor Masivo listo en http://localhost:${PORT}`);
  console.log(`📡 Esperando señales de la App de Ionic...`);
});