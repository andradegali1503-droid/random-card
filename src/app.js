import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function() {
  //write your code here

  function generarCarta() {
    const palos = ["♠", "♥", "♦", "♣"];
    const numeros = [1,2,3,4,5,6,7,8,9,10,"J","Q","K"];

    const palo = palos[Math.floor(Math.random() * palos.length)];
    let numero = numeros[Math.floor(Math.random() * numeros.length)];

    if (numero === 1) numero = "A";

    const iconos = document.querySelectorAll(".icon-card-up, .icon-card-down");
    const numeroElemento = document.querySelector(".number");

    iconos.forEach(icono => icono.textContent = palo);
    numeroElemento.textContent = numero;

    if (palo === "♥" || palo === "♦") {
      iconos.forEach(i => i.classList.add("red"));
      numeroElemento.classList.add("red");
    } else {
      iconos.forEach(i => i.classList.remove("red"));
      numeroElemento.classList.remove("red");
    }
  }

  // 👉 Botón
  const boton = document.querySelector("#btn-carta");
  boton.addEventListener("click", generarCarta);

  // 👉 Carta inicial
  generarCarta();

};
