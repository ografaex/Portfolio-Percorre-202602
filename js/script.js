// A variável frase guarda o texto que será mostrado na tela.

let frase = "aprendendo desenvolvimento web...";


// A variável posicao indica qual letra será escrita.
// No JavaScript, a primeira posição de um texto é 0.

let posicao = 0;


// Uma função é um conjunto de instruções que podemos executar.

function digitar() {


    /*
        O if verifica uma condição.

        Neste caso, verifica se a posição atual é menor
        que a quantidade de caracteres da frase.

        O length retorna a quantidade de caracteres do texto.

        Enquanto houver caracteres para escrever,
        as instruções dentro do if serão executadas.
    */

    if (posicao < frase.length) {


        /*
            document representa o documento HTML.

            getElementById procura um elemento pelo seu id.

            textContent permite alterar o texto desse elemento.

            charAt pega o caractere que está na posição indicada.

            O += acrescenta a nova letra ao texto que já existe.
        */

        document.getElementById("texto-digitando").textContent += frase.charAt(posicao);


        // Soma 1 à posição para passar para a próxima letra.

        posicao++;


        /*
            setTimeout executa uma função depois de um tempo.

            Neste caso, espera 80 milissegundos para
            executar novamente a função digitar.

            Isso faz com que as letras apareçam uma por vez.
        */

        setTimeout(digitar, 80);

    }

}

// Executa a função pela primeira vez para iniciar a digitação.

digitar();
