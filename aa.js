let display = document.getElementById('display');
let numeroAtual = '';
let numeroAnterior = '';
let operacaoAtual = '';

function inserirNumero(numero) {
    if (numeroAtual === '0') {  
         numeroAtual = numero; 
    } else {
          numeroAtual += numero;
    }
    display.textContent = numeroAtual;
}

function operacao(op) {
    if (numeroAtual === '') return;

    if(numeroAnterior  !== '' && operacaoAtual !== ''){
        calcular();
    }
    
    numeroAnterior = numeroAtual;
    numeroAtual = '';
    operacaoAtual = op;
    display.textContent = op;
}

function calcular(){
     if (numeroAnterior=== ''|| numeroAtual === '' || operacaoAtual === '') return;

     let resultado;
     let anterior = parseFloat(numeroAnterior);
     let atual = parseFloat(numeroAtual);  

     switch (operacaoAtual){
         case '+':
              resultado = anterior + atual;
              break;
         case '-':
              resultado = anterior - atual;  
              break;
         case '*':
               resultado = anterior * atual; 
               break;
         case '/':
               resultado = anterior / atual;  
               break;
         default:
              return;
      }  
       numeroAtual = resultado.toString();
       numeroAnterior = '';
       operacaoAtual = '';
       display.textContent = resultado;
}

function limpar(){
      numeroAtual = '';
      numeroAnterior = '';
      operacaoAtual = '';
      display.textContent = '0';
}