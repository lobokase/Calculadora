const visor = document.getElementById("visor");
const botoes = document.querySelectorAll("button");
const historico = document.getElementById("historico");

botoes.forEach(botao => {

  botao.addEventListener("click", () => {

    const valor = botao.textContent;

    // limpar
    if (valor === "C") {
      visor.value = "";
      return;
    }

    // resultado
    if (valor === "=") {

      try {

        const conta = visor.value;

        const resultado = eval(conta);

        visor.value = resultado;

        // histórico
        const li = document.createElement("li");

        li.textContent = `${conta} = ${resultado}`;

        historico.appendChild(li);

      } catch {
        visor.value = "Erro";
      }

      return;
    }

    // porcentagem
    if (valor === "%") {
      visor.value = Number(visor.value) / 100;
      return;
    }

    // adicionar valor
    visor.value += valor;

  });

});