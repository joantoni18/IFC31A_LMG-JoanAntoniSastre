var mesos = ["gener", "febrer", "març", "abril", "maig", "juny",
             "juliol", "agost", "setembre", "octubre", "novembre", "desembre"];

var numero = parseInt(prompt("Introdueix un número de mes (1-12):"));

if (numero >= 1 && numero <= 12) {
  alert(mesos[numero - 1]);   // l'array comença a la posició 0
} else {
  alert("Número de mes no vàlid");
}