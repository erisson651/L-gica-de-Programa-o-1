function calcularSituacao() {
  // Lendo os valores
  const nome = document.getElementById("nome").value;
  const nota1 = parseFloat(document.getElementById("nota1").value);
  const nota2 = parseFloat(document.getElementById("nota2").value);
  const nota3 = parseFloat(document.getElementById("nota3").value);

  // Verifica se os campos foram preenchidos corretamente
  if (nome.trim() === "" || isNaN(nota1) || isNaN(nota2) || isNaN(nota3)) {
    document.getElementById("resultado").textContent =
      "Por favor, preencha o nome e as três notas corretamente.";
    return;
  }

  const media = (nota1 + nota2 + nota3) / 3;

  // Condicional pra definir a situação do aluno
  let situacao;
  if (media >= 6) {
    situacao = "Aprovado";
  } else {
    situacao = "Reprovado";
  }

  document.getElementById("resultado").textContent =
    `${nome} - Média: ${media.toFixed(2)} - Situação: ${situacao}`;
}