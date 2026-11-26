
function calculaHash(senha) {
    let valor = 0;

    for (let letra of senha) {
        valor += letra.charCodeAt(0);
    }

    return valor;
}

function calcularHash() {
    const senha = document.getElementById("senha").value;
    const resultado = document.getElementById("resultado");
    const detalhes = document.getElementById("detalhes");

    if (senha.length === 0) {
        resultado.innerHTML = 
            "<p>Por favor, digite uma senha!</p>";

        detalhes.innerHTML = "";
        return;
    }

    let valor = 0;
    let explicacao = "";

    for (let letra of senha) {
        let codigo = letra.charCodeAt(0);

        valor += codigo;

        explicacao += `
            <div class="detalhe-item">
                Caractere: <strong>${letra}</strong>
                | Código: ${codigo}
            </div>
        `;
    }

    resultado.innerHTML = `
        <h3>Resultado do Hash</h3>
        <p>Senha digitada: ${senha}</p>
        <p>Valor calculado: <strong>${valor}</strong></p>
    `;

    detalhes.innerHTML = `
        <h3 style="margin-top:20px; color:#60a5fa;">
            Análise dos caracteres
        </h3>
        ${explicacao}
    `;
}
