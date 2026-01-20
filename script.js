/*
Logica de programaçao em JavaScript 

JavaScript é uma linguagem de programação leve, interpretada e baseada em objetos. Ela é mais conhecida como a linguagem de script para páginas web, mas também é usada em muitos outros ambientes sem navegador, como Node.js e Apache CouchDB.

JavaScript é uma linguagem de programação que permite implementar funcionalidades complexas em páginas web. Toda vez que uma página web faz mais do que apenas mostrar informações estáticas — exibindo conteúdo atualizado em tempo real, mapas interativos ou gráficos animados, por exemplo — o JavaScript provavelmente está envolvido.
    -Variaveis
    -Funções
    -Condicionais
    -Laços de repetição
    -Eventos
    - funcao e um conjunto de instruçoes que executa uma tarefa ou calcula um valor quando eu chamo ela

    [] criar um input de texto no HTML
    [] criar um botão no HTML


    [] saber quando o botao for clicado
    [] pegar o texto que o usuário digitou
    [] mostrar o texto de volta para o usuário

    [] criar uma função para fazer isso
    [] adicionar um evento de clique ao botão para chamar a função

    [] dentro da função, pegar o valor do input
    [] mostrar o valor em um alerta

// escrevo function , passo 2 dou um nome para a funçao, passo 3 abro e fecho parenteses, passo 4 abro e fecho chaves



Algoritmos são conjuntos de instruções ou regras bem definidas, ordenadas e finitas que permitem a resolução de um problema ou a realização de uma tarefa específica. Eles são fundamentais na ciência da computação e na programação, pois fornecem um passo a passo claro para que um computador possa executar uma determinada função.
      -os passos na criação de um algoritmo:
        1. Definir o problema: Compreender claramente o problema que precisa ser resolvido.
        2. Analisar os requisitos: Identificar os dados de entrada, as operações necessárias e os resultados esperados.

    fetch / ferramenta do JavaScript para entrar em contato com um servidor e pedir alguma coisa
    await / esperar a resposta do servidor - tenho que usar o async na funçao
    json / formato padrao de dados que a maioria das APIs usam para enviar e receber informaçoes

*/

let inputTexto = document.querySelector(".input-texto"); // pegar o input do HTML e armazenar na variavel
let traduçaoTexto = document.querySelector(".traduçao"); // pegar o paragrafo do HTML e armazenar na variavel
let idioma = document.querySelector(".idioma"); // pegar o select do HTML e armazenar na variavel

async function traduzir() { // criar a funçao de traduzir como uma funçao assincrona


    let endereco = "https://api.mymemory.translated.net/get?q=" + inputTexto.value + "&langpair=pt-br|" + idioma.value; // criar o endereco da API de tradução

    let resposta = await fetch(endereco) // usar o fetch para pegar a resposta da API

    let dados = await resposta.json(); // transformar a resposta em JSON

    traduçaoTexto.textContent = dados.responseData.translatedText; // mostrar a tradução no paragrafo do HTML

}

// adicionar um evento de clique ao botao para chamar a funçao traduzir
function ouvirVoz() {
    let voz = window.webkitSpeechRecognition // ferramenta de transcriçao de voz para texto

    let reconhecimentoVoz = new voz(); // deixando ela pronta para uso

    // iniciar o reconhecimento de voz
    reconhecimentoVoz.lang = "pt-BR";

    reconhecimentoVoz.onresult = (evento) => {
       let textoTranscricao = evento.results[0][0].transcript; // pegar o texto transcrito
       inputTexto.value = textoTranscricao; // colocar o texto transcrito no input

         traduzir(); // chamar a funçao de traduzir
    }

    reconhecimentoVoz.start(); // iniciar o reconhecimento de voz
}

