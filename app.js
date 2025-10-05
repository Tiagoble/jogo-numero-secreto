let listaNumeroSorteados = [];
let numeroLimite = 100;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;
function setarQuerySelector(conteudo, tag){
    let campo;
    campo = document.querySelector(tag);
    campo.innerHTML = conteudo;
    responsiveVoice.speak(conteudo, "Brazilian Portuguese Female", {rate:1.0});
}
document.getElementById("reiniciar").setAttribute("disabled", true);
function menssagemInicial(){
    setarQuerySelector("Jogo do número secreto", "h1");
    setarQuerySelector(`Escolha um número entre 1 e ${numeroLimite}`, "p");
}

menssagemInicial();

function verificarChute(){
    let chute = document.querySelector("input").value;
    
    if(chute == numeroSecreto){
        let palavraTentativa = tentativas > 1 ? "Tentativas" : "tentativa";
        let menssagemTentativas = `Você ganhou o jogo do número secreto com ${tentativas} ${palavraTentativa}`;
        
        setarQuerySelector("Acertou!", "h1");
        setarQuerySelector(menssagemTentativas, "p");

        document.getElementById("reiniciar").removeAttribute("disabled");
    }else if(chute > numeroSecreto){
        setarQuerySelector("O número secreto é menor", "p")
    }else{
        setarQuerySelector("O número secreto é maior", "p");
    }
    tentativas++;
    limparNumero();
}

function gerarNumeroAleatorio(){
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeElementosNaLista = listaNumeroSorteados.length;

    if(quantidadeElementosNaLista == numeroLimite){
        listaNumeroSorteados = [];
    }
    
    if(listaNumeroSorteados.includes(numeroEscolhido)){
        return gerarNumeroAleatorio();
    }else{
        listaNumeroSorteados.push(numeroEscolhido);
        console.log(listaNumeroSorteados)
        return numeroEscolhido;
    }
}

function limparNumero(){
    chute = document.querySelector("input");
    chute.value = "";
}


function reiniciarJogo(){
    numeroSecreto = gerarNumeroAleatorio();
    limparNumero();
    tentativas = 1;
    menssagemInicial();
    document.getElementById("reiniciar").setAttribute("disabled", true);
}