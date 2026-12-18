//------------------//
// ANIMATION SMOOTH //
//------------------//
// Math.. trop de math..
// Crée une fonction cosinus avec une variation de ${variation}, une période de ${loopTime} et un x de ${obj.animTime}
// Lorsque ${obj.animTime} est égale à ${loopTime}, remet le ${obj.animTime} à 0
// (Fonction modélisé sur desmos avec l'aide d'une amie. (Cyrine))
function smoothAnimation(variation, obj, loopTime) {
  if (obj.animTime <= 0) {
    obj.animTime = loopTime;
  }
  obj.animTime--;

  let nOffset = (variation / 2) * (Math.cos((Math.PI / (loopTime / 2)) * obj.animTime) + 1);

  return nOffset;
}
