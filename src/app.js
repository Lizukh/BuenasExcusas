import "bootstrap";
import "./style.css";

import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function() {
  // Excusas para generar
  let who =    ['Mi Papá', 'Drácula', 'Mi gato', 'Mi amigo imaginario', 'Mi gemelo malvado'];
  let action = ['rompió', 'estalló', 'succionó', 'vendió', 'embargó'];
  let what =   ['mi cuenta de Disney+', 'mi apartamento', 'mi auto', 'mi nave espacial', 'el internet'];
  let when =   ['en mi infancia.', 'hace 5 días.', 'en la casa de mi suegra.', 'en la madrugada.', 'antes de la reunion.', 'hace millones de años.']

  // Devuelve una excusa aleatoria
  function generaExcusa() {
    let randomWho = Math.floor(Math.random() * who.length);
    let randomAction = Math.floor(Math.random() * action.length);
    let randomWhat = Math.floor(Math.random() * what.length);
    let randomWhen = Math.floor(Math.random() * when.length);
    return `${who[randomWho]} ${action[randomAction]} ${what[randomWhat]} ${when[randomWhen]}`;
  }
  // Muestra la excusa al cargar la pagina
  document.getElementById("excusa").innerHTML = generaExcusa();
  // Tiempo de 5 segundos
  setInterval(() => {document.getElementById("excusa").innerHTML = generaExcusa();}, 5000);
}