function calcularIMC() {
  const nome = document.getElementById("nome").value;
  const peso = parseFloat(document.getElementById("peso").value);
  const altura = parseFloat(document.getElementById("altura").value);
  const resultado = document.getElementById("resultado");

  if (!nome || isNaN(peso) || isNaN(altura)) {
    resultado.innerHTML = "Por favor, preencha todos os campos corretamente.";
    return;
  }

  const imc = peso / (altura * altura);
  let classificacao = "";

  if (imc < 18.5) {
    classificacao = "Você está abaixo do peso.";
  } else if (imc < 24.9) {
    classificacao = "Você está com peso ideal. Parabéns!";
  } else if (imc < 29.9) {
    classificacao = "Você está com sobrepeso.";
  } else if (imc < 34.9) {
    classificacao = "Você está com obesidade grau I.";
  } else if (imc < 39.9) {
    classificacao = "Você está com obesidade grau II.";
  } else {
    classificacao = "Você está com obesidade grau III.";
  }

  resultado.innerHTML = `${nome}, seu IMC é <strong>${imc.toFixed(2)}</strong>. ${classificacao}`;
}
