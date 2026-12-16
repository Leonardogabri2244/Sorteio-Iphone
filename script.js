
const SHEETS_ENDPOINT = "https://script.google.com/macros/s/AKfycbzFUDFDHWXBq8qzROZXJ2TqCG0cYonRjDeXrTT7qgjNRR9xcERgTKESxmzFEO_cOPT0/exec";

const form = document.getElementById("signup-form");
const statusMessage = document.getElementById("form-status");
const button = document.getElementById("submit-button");

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    if (document.getElementById("website").value) return;

    if (!SHEETS_ENDPOINT.startsWith("https://script.google.com/")) {
        statusMessage.textContent =
            "O formulário ainda não está conectado à planilha.";
        return;
    }

    button.disabled = true;
    button.textContent = "ENVIANDO...";

    const data = new URLSearchParams();

    data.append("name", document.getElementById("name").value.trim());
    data.append("email", document.getElementById("email").value.trim());
    data.append("phone", document.getElementById("phone").value.trim());
    data.append("consent", "yes");

    try {
        await fetch(SHEETS_ENDPOINT, {
            method: "POST",
            mode: "no-cors",
            body: data
        });

        statusMessage.textContent =
            "Solicitação enviada. Obrigado pelo interesse!";

        form.reset();

    } catch (error) {
        statusMessage.textContent =
            "Erro ao enviar. Tente novamente.";

    } finally {
        button.disabled = false;
        button.textContent = "ENVIAR CADASTRO";
    }
});
