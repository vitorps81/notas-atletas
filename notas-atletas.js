class Atleta {
  constructor(nome, notas) {
    this.nome = nome;
    this.notas = notas;
  }

  calcularMedia() {
    let notasOrdenadas = [...this.notas].sort((a, b) => a - b);
    let notasComputadas = notasOrdenadas.slice(1, 4);
    let soma = notasComputadas.reduce((acc, nota) => acc + nota, 0);

    return soma / notasComputadas.length;
  }

  getResultado() {
    return `Atleta: ${this.nome}
Notas Obtidas: ${this.notas.join(",")}
Média Válida: ${this.calcularMedia().toFixed(2)}\n`;
  }
}

let atletas = [
  new Atleta("Cesar Abascal", [10, 9.34, 8.42, 10, 7.88]),
  new Atleta("Fernando Puntel", [8, 10, 10, 7, 9.33]),
  new Atleta("Daiane Jelinsky", [7, 10, 9.5, 9.5, 8]),
  new Atleta("Bruno Castro", [10, 10, 10, 9, 9.5])
];

console.log(atletas.forEach(atleta => console.log(atleta.getResultado())));
