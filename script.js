const messages = document.getElementById("messages");
const composer = document.getElementById("composer");
const userMessage = document.getElementById("userMessage");
const companyForm = document.getElementById("companyForm");
const companySummary = document.getElementById("companySummary");
const quickButtons = document.querySelectorAll(".quick-actions button");

const botReplies = [
  "Perfeito! Vou montar opções personalizadas com base no seu perfil de viagem.",
  "Claro! Também posso orientar sobre vistos, seguro viagem e documentação.",
  "Posso cuidar do planejamento completo, incluindo hotel, passeios e transfers.",
];

const registrationReply =
  "Nosso cadastro empresarial agiliza cotações, contratos e condições especiais para grupos corporativos.";

function addMessage(text, isUser = false) {
  const message = document.createElement("div");
  message.className = `message ${isUser ? "user" : "bot"}`;

  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.textContent = isUser ? "VC" : "BT";

  const bubble = document.createElement("div");
  const paragraph = document.createElement("p");
  paragraph.textContent = text;

  bubble.appendChild(paragraph);
  message.appendChild(avatar);
  message.appendChild(bubble);

  messages.appendChild(message);
  messages.scrollTop = messages.scrollHeight;
}

function respondToUser(text) {
  const lowerText = text.toLowerCase();
  let reply = botReplies[Math.floor(Math.random() * botReplies.length)];

  if (lowerText.includes("cadastro") || lowerText.includes("empresa")) {
    reply = registrationReply;
  }

  if (lowerText.includes("nacional")) {
    reply =
      "Para destinos nacionais, posso sugerir rotas com voos diretos, hospedagens e experiências culturais.";
  }

  if (lowerText.includes("internacional")) {
    reply =
      "Para viagens internacionais, preparo sugestões com base no clima, câmbio e exigências sanitárias.";
  }

  setTimeout(() => addMessage(reply), 500);
}

composer.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = userMessage.value.trim();
  if (!text) return;

  addMessage(text, true);
  respondToUser(text);
  userMessage.value = "";
});

quickButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const text = button.dataset.message;
    addMessage(text, true);
    respondToUser(text);
  });
});

companyForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(companyForm);

  const summaryLines = [
    `Empresa: ${formData.get("companyName")}`,
    `Endereço: ${formData.get("companyAddress")}`,
    `Redes sociais: ${formData.get("companySocial") || "Não informado"}`,
    `Telefone: ${formData.get("companyPhone")}`,
    `Atendente: ${formData.get("attendantName")}`,
  ];

  companySummary.innerHTML = `
    <p><strong>Cadastro enviado com sucesso!</strong></p>
    <p>${summaryLines.join("<br />")}</p>
  `;

  addMessage(
    `Cadastro recebido! ${formData.get(
      "attendantName"
    )}, em instantes enviarei propostas especiais.`,
    false
  );

  companyForm.reset();
});
