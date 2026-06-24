function calcularMedia() {
  // Lendo os valores e convertendo para número decimal
  const n1 = parseFloat(document.getElementById("num1").value);
  const n2 = parseFloat(document.getElementById("num2").value);
  const n3 = parseFloat(document.getElementById("num3").value);

  // Verifica se algum campo não foi preenchido corretamente
  if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
    document.getElementById("resultado").textContent =
      "Por favor, preencha os três números corretamente.";
    return;
  }

  const media = (n1 + n2 + n3) / 3;

  document.getElementById("resultado").textContent =
    `A média entre ${n1}, ${n2} e ${n3} é: ${media.toFixed(2)}`;
}