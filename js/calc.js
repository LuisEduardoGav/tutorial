function suma() {
    console.log('SUmar')
    let numero1 = document.getElementById('numero1');
    console.log(numero1)
    let numero2 = document.getElementById('numero2');

    const suma = parseInt(numero1.value) + parseInt(numero2.value);

    document.getElementById('resultado').value = suma
    
}