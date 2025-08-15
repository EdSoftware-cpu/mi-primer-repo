function SumarNumeros(){
    let NumeroUno = parseInt(document.getElementById("NumeroUno").value);
    let NumeroDos = parseInt(document.getElementById("NumeroDos").value);
    let resultado = document.getElementById("resultado");
    let operacion = document.getElementById("operacion");
    let suma = NumeroUno-NumeroDos;
    resultado.innerHTML =`El resultado de a operacion es: ${suma}`;
}