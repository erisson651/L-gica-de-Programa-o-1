function calcularTinta() {
  // Lendo os valores e convertendo para número decimal
  const largura = parseFloat(document.getElementById("largura").value);
  const altura = parseFloat(document.getElementById("altura").value);

  // Verifica se os campos foram preenchidos corretamente
  if (isNaN(largura) || isNaN(altura)) {
    document.getElementById("resultado").textContent =
      "Por favor, preencha a largura e a altura corretamente.";
    return;
  }

  const area = largura * altura;
  const litrosTinta = area / 2; // cada litro pinta 2m²

  document.getElementById("resultado").textContent =
    `Área a ser pintada: ${area.toFixed(2)} m² | Tinta necessária: ${litrosTinta.toFixed(2)} litros`;
}