function calcularCombustivel() {
  // Lendo os valores e convertendo para número decimal
  const distancia = parseFloat(document.getElementById("distancia").value);
  const consumo = parseFloat(document.getElementById("consumo").value);
  const preco = parseFloat(document.getElementById("preco").value);

  // Verifica se os campos foram preenchidos corretamente
  if (isNaN(distancia) || isNaN(consumo) || isNaN(preco)) {
    document.getElementById("resultado").textContent =
      "Por favor, preencha todos os campos corretamente.";
    return;
  }

  // Evita divisão por zero caso o consumo seja 0
  if (consumo <= 0) {
    document.getElementById("resultado").textContent =
      "O consumo do veículo deve ser maior que zero.";
    return;
  }

  const combustivelNecessario = distancia / consumo;
  const valorTotal = combustivelNecessario * preco;

  document.getElementById("resultado").textContent =
    `Combustível necessário: ${combustivelNecessario.toFixed(2)} litros | Valor total: R$ ${valorTotal.toFixed(2)}`;
}