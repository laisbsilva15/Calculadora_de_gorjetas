const campoValor = document.getElementById('valor');
const botao = document.getElementById('calcular');
const resultadoDiv = document.getElementById('resultado');

//   resultadoDiv.textContent = "Cliquei no botão 🥫🥡😁"
// alert("Só goiaba! 🍨🍮🍷 ")
//  console.log("Só frutas! 🍨🍮🍷 ")

botao.addEventListener('click', () => {
    const valor = parseFloat(campoValor.value);
    if (isNaN(valor) || valor <= 0) {
        resultadoDiv.textContent = "🙄🙄 Digite apenas numeros"
        resultadoDiv.style.color = "#e74c3c";
        return;
    }    
    const valorFinal = valor * 1.10;
    resultadoDiv.textContent =
    fomrartarReal(valorFinal);
    resultadoDiv.style.color = "#11998e";
})

function fomrartarReal(valor){
    return valor.toLocaleString('pt-br', {style: 'currency', 
    currency: 'BRL'});
    }