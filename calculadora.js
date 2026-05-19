// Prepara o Node para conseguir ler o que você digita no teclado e responder na tela
const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

// Caixas para guardar os valores enquanto o programa roda
let soma = 0;
let totalValidos = 0;

console.log("--- Calculadora de Média (Digite 'sair' para encerrar) ---");

// Esta é a função que pede o número 
function pedirNumero() {
    readline.question("Digite um número inteiro: ", (entrada) => {

        // Se você digitar 'sair', o programa vai para a tela final e para tudo
        if (entrada.toLowerCase().trim() === "sair") {
            exibirResultado();
            return; // O 'return' serve para interromper o código aqui e não ir para as linhas de baixo
        }

        // Garante que a string contem apenas digitos e um sinal opcional de menos
        const ehInteiro = /^-?\d+$/.test(entrada.trim());

        // Se não for um número inteiro válido:
        if(!ehInteiro) {
            console.log("X Entrada Inválida! Digite apenas números inteiros.");
            pedirNumero(); // Pede o número de novo (recomeça a função)
            return;
        }

        // Se passou no teste acima, transforma o texto digitado em um número real
        const numero = parseInt(entrada, 10);

        // Guarda o número na soma e aumenta a contagem de números válidos
        soma += numero;
        totalValidos += 1;

        // Chama a função de novo para pedir o próximo número da lista
        pedirNumero(); 
    });  
}

// Esta função calcula a média e mostra na tela quando você digita 'sair'
function exibirResultado() {
    console.log("\n--- Resultado Final ---");

    // Se o utilizador digitar 'sair' logo de primeira, dá erro
    if (totalValidos === 0) {
        console.log("Nenhum número válido foi inserido");  
    } else {
        // Faz a conta da média e exibe com 2 casas decimais 
        const media = soma / totalValidos;
        console.log(`Total de entradas válidas: ${totalValidos}`)
        console.log(`Média aritmética: ${media.toFixed(2)}`)        
    }
    // Fecha o leitor de teclado para o programa encerrar no terminal
    readline.close()
}

// Dá a partida (Liga o programa chamando a função pela primeira vez)
pedirNumero();