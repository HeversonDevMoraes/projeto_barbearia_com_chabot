document.addEventListener('DOMContentLoaded', () => {

    // Define a data mínima no campo 'data' como a data atual
    const inputData = document.getElementById('data');
    const hoje = new Date().toISOString().split('T')[0];
    inputData.setAttribute('min', hoje);

    // Manipula o envio do formulário
    const form = document.getElementById('booking-form');

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        // Número do WhatsApp da Barbearia (Com DDD e sem traços/espaços)
        const numeroWhatsapp = "5541987874247"; // Ajuste para o número oficial

        // Captura dos valores do formulário
        const nome = document.getElementById('nome').value.trim();
        const servico = document.getElementById('servico').value;
        const barbeiro = document.getElementById('barbeiro').value;
        const dataBr = formatarData(document.getElementById('data').value);
        const horario = document.getElementById('horario').value;

        // Montagem da mensagem formatada para o WhatsApp
        const mensagem = `👋 *Olá! Gostaria de agendar um horário na Barbearia.*

 *Detalhes do Agendamento:*
• *Cliente:* ${nome}
• *Serviço:* ${servico}
• *Barbeiro:* ${barbeiro}
• *Data:* ${dataBr}
• *Horário:* ${horario}

Aguardando confirmação de disponibilidade!`;

        // Codifica o texto para formato de URL
        const mensagemUrl = encodeURIComponent(mensagem);

        // Gera o link da API do WhatsApp
        const urlWhatsapp = `https://api.whatsapp.com/send?phone=${numeroWhatsapp}&text=${mensagemUrl}`;

        // Abre o WhatsApp em uma nova aba
        window.open(urlWhatsapp, '_blank');
    });

    // Função auxiliar para converter YYYY-MM-DD para DD/MM/YYYY
    function formatarData(dataISO) {
        if (!dataISO) return '';
        const partes = dataISO.split('-');
        return `${partes[2]}/${partes[1]}/${partes[0]}`;
    }

});