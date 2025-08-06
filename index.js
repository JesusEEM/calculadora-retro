const button = document.querySelectorAll('button')
const inputText = document.querySelector('input')

let inputButton = []
let operadores = ['+', '-', '*', '/']
let num1 = 0
let num2 = 0
let result = 0
let operador = ''

// ToDo: 
// - Poder usar flotantes
// - Boton de reset


function handleOperacion(operacion) {
    if (operacion === '+') {
        
        result = parseInt(num1) + parseInt(num2)
        inputText.value = result
    }

    if (operacion === '-') {
        
        result = parseInt(num1) - parseInt(num2)
        inputText.value = result
    }

    if (operacion === '*') {
        
        result = parseInt(num1) * parseInt(num2)
        inputText.value = result
    }

    if (operacion === '/') {
        
        result = parseInt(num1) / parseInt(num2)
        inputText.value = result
    }
} 


button.forEach(button => button.addEventListener('click', event => {
    event.preventDefault()
    let number = event.target.innerText

    if (operadores.includes(number)) {
        operador = number
        num1 = num1 + parseInt(inputText.value)
        inputText.value = ''
        inputButton = []
        return
    }

    if (number === '=') {
        num2 = inputText.value
        handleOperacion(operador)
        return
    }

    inputButton.push(number)

    let finalNumber =  inputButton.join('')
    let intText = parseInt(finalNumber)

    inputText.value = intText
}))

inputText.addEventListener('keypress', event => {
    const tecla = event.key
    if (operadores.includes(tecla)) {
        event.preventDefault()
        operador = tecla
        num1 = num1 + parseInt(inputText.value)
        inputText.value = ''
        inputButton = []
        return
    }

    if (tecla === '=' || tecla == 'Enter') {
        num2 = inputText.value
        handleOperacion(operador)
        return
    }

})


