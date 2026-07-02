function calcular() {
    // Obtém os valores digitados
    let valor15 = Number(document.getElementById("valor15").value);
    let tempo = Number(document.getElementById("tempo").value);

    // Calcula a quantidade de períodos de 15 minutos
    let periodos = Math.ceil(tempo / 15);

    // Calcula o valor total
    let valorTotal = periodos * valor15;

    // Exibe o resultado
    document.getElementById("resultado").innerHTML =
        "Valor a pagar: R$ " + valorTotal.toFixed(2);
}