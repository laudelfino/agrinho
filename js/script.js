document.addEventListener("DOMContentLoaded", function() {
    
    const btnSolo = document.getElementById("btn-solo");
    const btnAgua = document.getElementById("btn-agua");
    const painelConteudo = document.getElementById("conteudo-painel");

    // Criamos os conteúdos juntando a tag da imagem com o texto explicativo
    const conteudoSolo = `
        <img src="assets/solo.jpg" alt="Plantio Direto" class="img-painel">
        <p><strong>Plantio Direto em Maringá:</strong> Esta técnica revolucionária evita revirar a terra com tratores pesados. Os restos da colheita antiga ficam no chão como uma 'coberta protecional'. Isso impede que as chuvas fortes da nossa região arrastem a terra roxa produtiva, combatendo a erosão e mantendo o solo rico em nutrientes por muito mais tempo.</p>
    `;
    
    const conteudoAgua = `
        <img src="assets/agua.jpg" alt="Preservação de Rios" class="img-painel">
        <p><strong>Preservação do Rio Pirapó:</strong> O agronegócio moderno em Maringá entende que sem água pura não há produção. Por isso, as propriedades rurais utilizam cercamento e plantio de mudas nativas para proteger as Matas Ciliares e as nascentes. Essa vegetação funciona como um filtro natural, garantindo a qualidade da água que abastece a nossa cidade.</p>
    `;

    // Carrega o solo por padrão ao abrir o site
    painelConteudo.innerHTML = conteudoSolo;

    // Ação do botão Solo
    btnSolo.addEventListener("click", function() {
        painelConteudo.innerHTML = conteudoSolo;
        btnSolo.classList.add("active");
        btnAgua.classList.remove("active");
    });

    // Ação do botão Água
    btnAgua.addEventListener("click", function() {
        painelConteudo.innerHTML = conteudoAgua;
        btnAgua.classList.add("active");
        btnSolo.classList.remove("active");
    });

});