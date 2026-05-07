//Ejecución de los comandos (generales) al cargar la página
let nombre =  prompt("Ingrese su nombre:")/*con let se declara la variable de nombre, se usa prompt para que el usuario escriba lo que se le solicita*/ 
let edad = prompt("Ingrese su edad: ") /*con let se declara la variable para edad, se usa prompt para que el usuario ingrese la edad*/
let Confirmar = confirm("¿Desea continuar?")/*El "confirm" sirve para pedir una confirmacion en js, devuelve un valor booleano (true o false) dependiendo de la respuesta del usuario*/
if (Confirmar) {
    alert("Hola" + " " + nombre + " " + "¡Gracias por continuar!")/*El "alert" sirve para mostrar un mensaje en js*/
}
else {
    alert("Hola" + " " + nombre + " " + "¡Gracias por su visita!")
    window.close()/*El "window.close()" sirve para cerrar la ventana del navegador, pero solo funciona si la ventana fue abierta por un script, no funcionará si el usuario abrió la página directamente*/
}

//------------------------------------------------------------------------------------------------------------------------------------------
