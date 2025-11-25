let entrada = document.querySelector('.container__input')
const primeiro_resultado = document.querySelector('.container__texto h1')
const segundo_resultado = document.querySelector('.texto__paragrafo')
const button1 = document.querySelector('.container__botao')
const button2 = document.querySelector('#reiniciar')


button1.addEventListener('click',verificar_valor)
button2.addEventListener('click',reiniciar)

function verificar_valor() {
button2.disabled = false
if (entrada.value == 5){
    primeiro_resultado.innerHTML = 'Resultado' 
    segundo_resultado.innerHTML = `acertou ${entrada.value}`
}else {  primeiro_resultado.innerHTML = 'Resultado' 
         segundo_resultado.innerHTML = `errou ${entrada.value}`
}   

}

function reiniciar() {
 entrada.value = ''
 primeiro_resultado.innerHTML = ''
 segundo_resultado.innerHTML = ''
}