let listaDeNumerosSorteados=[];
let numeroLimite=10;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;

exibirMensagemInicial();

console.log(`--------------- ${numeroSecreto}`);

function verificarChute(){
    let chute = document.querySelector("input").value;
    if(chute == numeroSecreto){
        exibirTextoNaTela("h1","Acertou!");
        let palavraTentiva = tentativas > 1 ? "tentativas":"tentativa";
        let mensagemTentativas = `você descobriu o número secreto com ${tentativas} ${palavraTentiva}.`;
        exibirTextoNaTela("p",mensagemTentativas);
        document.getElementById("reiniciar").removeAttribute("disabled");
    } else {
        if(numeroSecreto < chute){
            exibirTextoNaTela("p","numero secreto é menor.");
        } else {
            exibirTextoNaTela("p","numero secreto é maior.");
        }
    }
    tentativas++;
    limpaCampo();
}

function exibirTextoNaTela(tag,texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto,"Brazilian Portuguese Female",{rate:1.1});
}

function gerarNumeroAleatorio(){
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;
    if(quantidadeDeElementosNaLista==numeroLimite){
        listaDeNumerosSorteados=[];
    }
    if(listaDeNumerosSorteados.includes(numeroEscolhido)){
        return gerarNumeroAleatorio();
    } else {
        listaDeNumerosSorteados.push(numeroEscolhido);
        console.log(listaDeNumerosSorteados);
        return numeroEscolhido;
    }
}

function limpaCampo(){
    chute  = document.querySelector("input");
    chute.value = "";
}

function reiniciarJogo(){
    numeroSecreto = gerarNumeroAleatorio();
    console.log(`--------------- ${numeroSecreto}`);
    limpaCampo();
    tentativas = 1;
    exibirMensagemInicial();
    document.getElementById("reiniciar").setAttribute("disabled",true);
}

function exibirMensagemInicial(){
    exibirTextoNaTela("h1","Jogo do Numero Secreto.");
    exibirTextoNaTela("p","Escolha um numero de 1 a 10");
}

