
// Sistema completo

// Assim que carregar a página:
const numeroSecreto = Math.floor(Math.random() * 100) + 1; // número aleátorio de 1 a 100
const maxTentativas = 10; // Número máximo de chances
let tentativasRestantes = maxTentativas; // Inicializador do contador

// Invocando a função do button
function chutar() {
    // Puxando os Id's
    const input = document.getElementById("palpite");
    const mensagem = document.getElementById("mensagem");
    const restantes = document.getElementById("restantes");

    let palpite = Number(input.value);

    // 1º - Validar o palpite
    if (isNaN(palpite) || palpite < 1 || palpite > 100) {
        mensagem.textContent = "Digite um número entre 1 e 100.";
        mensagem.style.color = "red";
        return;
    }

    //2º - Conferir se bate com o número secreto
    if (palpite === numeroSecreto) {
        mensagem.textContent = "Parabénssss você acertou!🎉🎉🎉"
        mensagem.style.color = "green";
        input.disabled = true;
        return;
    }

    //3º - Decrementar as chances
    tentativasRestantes--;
    restantes.textContent = tentativasRestantes;

    // 4º - Verificar fim do jogo
    if (tentativasRestantes === 0) {
        mensagem.textContent = `Você perdeu! O número secreto era ${numeroSecreto}.`;
        mensagem.style.color = `red`;
        input.disabled = true;
        return;
    }

    //5º - Dicas de maior ou menor
    if (palpite < numeroSecreto) {
        mensagem.textContent = "O número secreto é MAIOR";
        mensagem.style.color = "blue";
    } else {
        mensagem.textContent = "O número secreto é MENOR";
        mensagem.style.color = "blue";
    }

    input.value = "";
    input.focus();
}







