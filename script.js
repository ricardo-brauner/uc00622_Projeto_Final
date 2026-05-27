function mudarconteudo(tema) {
    let titulo = document.getElementById('titulo-noticia');
    let texto = document.getElementById('texto-noticia');

    switch (tema) {
        case 1:
            titulo.innerText = "O que é Engenharia Social?";
            texto.innerText = "É uma técnica de manipulação psicológica usada por criminosos para enganar pessoas e obter dados confidenciais. O caso Uber é um exemplo clássico, onde um invasor usou esta técnica para enganar um funcionário e aceder a sistemas internos da empresa.";
            break;

        case 2:
            titulo.innerText = "Como Funciona o Ataque";
            texto.innerText = "Um ataque segue normalmente quatro fases: 1. Investigação (escolha do alvo), 2. Aproximação (ganhar confiança), 3. Exploração (o ataque em si para obter dados) e 4. Saída (remover vestígios para não ser apanhado).";
            break;

        case 3:
            titulo.innerText = "Tipos de Ataques Comuns";
            texto.innerText = "Os burlões utilizam vários métodos: Phishing (e-mails falsos), Smishing (SMS fraudulentos), Vishing (chamadas manipuladoras) e Baiting (uso de iscas como pens USB ou downloads grátis).";
            break;

        case 4:
            titulo.innerText = "Dicas de Segurança e Proteção";
            texto.innerText = "Para se proteger deve: desconfiar de pedidos urgentes ou prémios inesperados, verificar sempre o remetente oficial, nunca partilhar códigos de SMS e ativar a autenticação de dois fatores (2FA) em todas as contas.";
            break;

        case 5:
            titulo.innerText = "Fale com um Especialista";
            texto.innerHTML = `
                <p>Dúvidas sobre segurança? Envie-nos uma mensagem:</p>
                <form id="meuFormulario">
                    <input type="text" id="nome" placeholder="Seu nome" required>
                    <input type="email" id="email" placeholder="Seu e-mail" required>
                    <textarea id="mensagem" rows="3" placeholder="Escreva aqui a sua dúvida..."></textarea>
                    <button type="button" onclick="enviarDados()" style="background:#2c3e50; color:white; padding:10px; cursor:pointer; border:none; font-weight:bold;">Enviar Agora</button>
                </form>`;
            break;

        default:
            titulo.innerText = "Portal de Alerta de Engenharia Social";
            texto.innerText = "Bem-vindo ao nosso portal! Aqui encontrará informações detalhadas sobre como se proteger contra ameaças digitais. Utilize o menu acima para navegar pelos tópicos.";
    }
}

function enviarDados() {
    alert('Mensagem enviada com sucesso! Um especialista entrará em contacto em breve.');
    const form = document.getElementById('meuFormulario');
    if (form) form.reset();
}