import nodemailer from "nodemailer";

export default async function handler(req, res) {
  // Establecer headers para CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  // Manejar solicitudes OPTIONS (preflight)
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }
  
  if (req.method !== "POST") {
    return res.status(405).json({ 
      message: "Method not allowed",
      error: "Solo se permiten solicitudes POST"
    });
  }

  // Verificar que el cuerpo de la solicitud exista
  if (!req.body) {
    return res.status(400).json({ 
      message: "Bad Request",
      error: "El cuerpo de la solicitud es requerido"
    });
  }

  const { name, email, phone, company, service, message } = req.body;

  // Validar campos requeridos
  if (!name || !email || !phone || !company || !service || !message) {
    return res.status(400).json({ 
      message: "Todos los campos son requeridos",
      error: "Faltan campos requeridos",
      required: ["name", "email", "phone", "company", "service", "message"]
    });
  }

  // Verificar variables de entorno
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS || !process.env.COMPANY_EMAIL) {
    console.error("❌ Variables de entorno no configuradas");
    return res.status(500).json({ 
      message: "Error de configuración del servidor",
      error: "Variables de entorno EMAIL_USER, EMAIL_PASS y COMPANY_EMAIL son requeridas"
    });
  }

  try {
    // Configurar transporte de correo
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Verificar conexión con el servidor de correo
    await transporter.verify();
    console.log("✅ Conexión con servidor de correo establecida");

    // Email para la empresa
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.COMPANY_EMAIL,
      subject: "Nueva solicitud de cliente - Grupo Global Brands",
      html: `
        <h2>Nueva solicitud de cliente</h2>
        <p><strong>Nombre:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Teléfono:</strong> ${phone}</p>
        <p><strong>Empresa:</strong> ${company}</p>
        <p><strong>Servicio solicitado:</strong> ${service}</p>
        <p><strong>Mensaje:</strong> ${message}</p>
        <hr>
        <p><small>Enviado desde el formulario de contacto de Grupo Global Brands</small></p>
      `,
    });

    // Email de confirmación al cliente
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Confirmación de recepción - Grupo Global Brands",
      html: `
        <h2>Gracias por contactarnos</h2>
        <p>Hola <strong>${name}</strong>,</p>
        <p>Hemos recibido su solicitud y en breve uno de nuestros representantes se pondrá en contacto con usted.</p>
        <p><strong>Detalles de su solicitud:</strong></p>
        <ul>
          <li><strong>Empresa:</strong> ${company}</li>
          <li><strong>Servicio solicitado:</strong> ${service}</li>
        </ul>
        <p>Atentamente,<br>Equipo de Grupo Global Brands</p>
      `,
    });

    console.log(`✅ Correos enviados exitosamente a ${email} y ${process.env.COMPANY_EMAIL}`);
    res.status(200).json({ 
      message: "Formulario enviado con éxito ✅",
      success: true 
    });
  } catch (error) {
    console.error("❌ Error enviando correos:", error);
    
    // Manejar errores específicos
    if (error.code === 'EAUTH') {
      return res.status(500).json({ 
        message: "Error de autenticación con el servidor de correo",
        error: "Verifique las credenciales de correo en las variables de entorno",
        code: 'EAUTH'
      });
    }
    
    if (error.code === 'ECONNREFUSED') {
      return res.status(500).json({ 
        message: "No se pudo conectar con el servidor de correo",
        error: "Verifique la configuración del servidor de correo",
        code: 'ECONNREFUSED'
      });
    }
    
    // Error general
    res.status(500).json({ 
      message: "Error al procesar la solicitud",
      error: error.message,
      code: 'GENERAL_ERROR'
    });
  }
}