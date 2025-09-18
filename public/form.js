document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#contact-form");
  const notificationContainer = document.getElementById("notification-container");

  function showNotification(message, type = "success") {
    const notif = document.createElement("div");
    notif.classList.add("notification", type);
    notif.textContent = message;
    
    // Añadir notificación al contenedor
    notificationContainer.appendChild(notif);

    // Auto remove notification after 4 seconds
    setTimeout(() => {
      if (notif.parentNode) {
        notif.classList.add('hiding');
        setTimeout(() => {
          if (notif.parentNode) {
            notif.remove();
          }
        }, 500);
      }
    }, 4000);
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const [name, email, phone, company] = form.querySelectorAll("input");
    const service = form.querySelector("select").value;
    const message = form.querySelector("textarea").value;

    const data = {
      name: name.value,
      email: email.value,
      phone: phone.value,
      company: company.value,
      service,
      message,
    };

    const btn = form.querySelector(".btn-submit");
    const originalBtnText = "Enviar Formulario";
    
    // Update button to show sending state
    btn.disabled = true;
    btn.innerHTML = `
      <span class="btn-text">Enviando...</span>
      <div class="btn-icon">
        <span class="material-icons">hourglass_empty</span>
      </div>
    `;

    try {
      console.log("Enviando solicitud a: /api/send-email");
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      // Primero verificamos si la respuesta es JSON
      const responseText = await res.text();
      
      // Mostrar en consola el contenido de la respuesta para debugging
      console.log("Respuesta del servidor (status " + res.status + "):", responseText);
      
      // Si el status es 404, mostramos un mensaje específico
      if (res.status === 404) {
        throw new Error(`Endpoint no encontrado (404). Verifica que la ruta /api/send-email exista.`);
      }
      
      let result;
      try {
        result = JSON.parse(responseText);
      } catch (jsonError) {
        // Si no es JSON válido, mostramos el error con el contenido real
        throw new Error(`Respuesta no válida del servidor (Status: ${res.status}): ${responseText.substring(0, 100)}...`);
      }

      if (res.ok) {
        showNotification("✅ Formulario enviado con éxito", "success");
        form.reset();
      } else {
        showNotification("❌ Error: " + (result.message || "No se pudo enviar"), "error");
      }
    } catch (err) {
      console.error("Error de conexión:", err);
      showNotification("⚠️ Advertencia: " + err.message, "warning");
    } finally {
      // Restore button to original state
      setTimeout(() => {
        btn.disabled = false;
        btn.innerHTML = `
          ${originalBtnText}
          <div class="btn-icon">
            <span class="material-icons">arrow_forward</span>
          </div>
        `;
      }, 1000);
    }
  });
});