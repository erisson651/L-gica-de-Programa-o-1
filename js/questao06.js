function calcularIMC() {
  // Lendo os valores
  const nome = document.getElementById("nome").value;
  const peso = parseFloat(document.getElementById("peso").value);
  const altura = parseFloat(document.getElementById("altura").value);

  // Verifica se os campos foram preenchidos corretamente
  if (nome.trim() === "" || isNaN(peso) || isNaN(altura) || altura <= 0) {
    document.getElementById("resultado").textContent =
      "Por favor, preencha o nome, o peso e a altura corretamente.";
    return;
  }

  // Fórmula do IMC: peso / (altura * altura)
  const imc = peso / (altura * altura);

  // Definindo a faixa de risco
  let faixa;
  if (imc < 20) {
    faixa = "Abaixo do peso";
  } else if (imc < 25) {
    faixa = "Normal";
  } else if (imc < 30) {
    faixa = "Excesso de peso";
  } else if (imc < 35) {
    faixa = "Obesidade";
  } else {
    faixa = "Obesidade mórbida";
  }

  document.getElementById("resultado").textContent =
    `Paciente: ${nome} | IMC: ${imc.toFixed(2)} | Faixa de risco: ${faixa}`;
}