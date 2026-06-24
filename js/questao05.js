function classificarTriangulo() {
  // Lendo os valores
  const a = parseFloat(document.getElementById("ladoA").value);
  const b = parseFloat(document.getElementById("ladoB").value);
  const c = parseFloat(document.getElementById("ladoC").value);

  // Verifica se os campos foram preenchidos corretamente
  if (isNaN(a) || isNaN(b) || isNaN(c)) {
    document.getElementById("resultado").textContent =
      "Por favor, preencha os três lados corretamente.";
    return;
  }

  // Verifica se realmente forma um triângulo
  // (a soma de dois lados sempre tem que ser maior que o terceiro)
  if (a + b <= c || a + c <= b || b + c <= a) {
    document.getElementById("resultado").textContent =
      "Essas medidas não formam um triângulo válido.";
    return;
  }

  // Classificação
  let tipo;
  if (a === b && b === c) {
    tipo = "Equilátero";
  } else if (a === b || b === c || a === c) {
    tipo = "Isósceles";
  } else {
    tipo = "Escaleno";
  }

  document.getElementById("resultado").textContent =
    `O triângulo é ${tipo}.`;
}