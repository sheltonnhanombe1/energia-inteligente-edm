var lampadas = []
var tipoLampada = document.getElementById("tipo-lampada");
var potencia = document.getElementById("potencia");
var quantidade = document.getElementById("quantidade");
var horas = document.getElementById("horas");
var botaoAdicionar = document.getElementById("adicionar-lampada")
var diasMes = document.getElementById("dias-mes");
var tarifa = document.getElementById("tarifa");
var listaLampadas = document.getElementById("itens-lampadas");
var consumoDiario = document.getElementById("consumo-diario");
var consumoMensal = document.getElementById("consumo-mensal");
var custoMensal = document.getElementById("custo-mensal");
var comparacaoIncandescente = document.getElementById("comparacao-incandescente");
var comparacaoFluorescente = document.getElementById("comparacao-fluorescente");
var comparacaoLed = document.getElementById("comparacao-led");
var barraIncandescente = document.getElementById("barra-incandescente");
var barraFluorescente = document.getElementById("barra-fluorescente");
var barraLed = document.getElementById("barra-led");
var resultadoEconomiaLed = document.getElementById("economia-led")
var resultadoEconomiaFinanceira = document.getElementById("economia-financeira");
var botaoCalcular = document.getElementById("calcular-consumo");
function adicionarLampada() {
if (potencia.value === "" || quantidade.value === "" || horas.value === "") {
    alert("Preencha todos os campos.");
    return;
}

if (Number(potencia.value) <= 0 || Number(quantidade.value) <= 0 || Number(horas.value) <= 0) {
    alert("Introduza valores superiores a zero.");
    return;
}

if (Number(horas.value) > 24) {
    alert("As horas de utilização não podem ultrapassar 24 por dia.");
    return;
}

if (!Number.isInteger(Number(quantidade.value))) {
    alert("A quantidade deve ser um número inteiro.");
    return;
}

    var novaLampada = {
        tipo: tipoLampada.value,
        potencia: Number(potencia.value),
        quantidade: Number(quantidade.value),
        horas: Number(horas.value)
    };
    lampadas.push(novaLampada)
    var item = document.createElement("li");

item.textContent = novaLampada.tipo + " - " +
    novaLampada.potencia + "W - " +
    novaLampada.quantidade + " unidade(s) - " +
    novaLampada.horas + " horas/dia";
var botaoRemover = document.createElement("button");
botaoRemover.textContent = "remover";
botaoRemover.addEventListener("click", function(){
  lampadas.splice(lampadas.indexOf(novaLampada),1);  
    item.remove();});
    item.appendChild(botaoRemover);
listaLampadas.appendChild(item);
potencia.value = "";
quantidade.value = "";
horas.value = "";
}
botaoAdicionar.addEventListener("click", adicionarLampada)
function calcularConsumo() {
if (lampadas.length === 0) {
    alert("Adicione pelo menos uma lâmpada.");
    return;
}
if (diasMes.value === "" || Number(diasMes.value) <= 0 || Number(diasMes.value) > 31) {
    alert("Introduza um número de dias entre 1 e 31.");
    return;
}
if (tarifa.value === "" || Number(tarifa.value) <= 0) {
    alert("Introduza uma tarifa válida.");
    return;
}
    var totalDiario = 0;
    var consumoIncandescente = 0;
    var consumoFluorescente = 0;
    var consumoLed = 0;

    for (var i = 0; i < lampadas.length; i++) {

        var consumo = (lampadas[i].potencia *
            lampadas[i].quantidade *
            lampadas[i].horas) / 1000;

        totalDiario = totalDiario + consumo;
        if (lampadas[i].tipo === "incandescente") {
    consumoIncandescente += consumo;
}

if (lampadas[i].tipo === "fluorescente") {
    consumoFluorescente += consumo;
}

if (lampadas[i].tipo === "led") {
    consumoLed += consumo;
}
    }

    var totalMensal = totalDiario * Number(diasMes.value);
    var mensalIncandescente = consumoIncandescente * Number(diasMes.value);
var mensalFluorescente = consumoFluorescente * Number(diasMes.value);
var mensalLed = consumoLed * Number(diasMes.value);
var maiorConsumo = Math.max(mensalIncandescente, mensalFluorescente, mensalLed);
barraIncandescente.style.width = (mensalIncandescente / maiorConsumo * 100) + "%";
barraFluorescente.style.width = (mensalFluorescente / maiorConsumo * 100) + "%";
barraLed.style.width = (mensalLed / maiorConsumo * 100) + "%";
var economiaLed = mensalIncandescente - mensalLed;
var economiaFinanceira = economiaLed * Number(tarifa.value);

    var custo = totalMensal * Number(tarifa.value);

    

    consumoDiario.textContent = totalDiario.toFixed(2) + " kWh";

    consumoMensal.textContent = totalMensal.toFixed(2) + " kWh";

    custoMensal.textContent = custo.toFixed(2) + " MT";
    comparacaoIncandescente.textContent = mensalIncandescente.toFixed(2) + " kWh";

comparacaoFluorescente.textContent = mensalFluorescente.toFixed(2) + " kWh";

comparacaoLed.textContent = mensalLed.toFixed(2) + " kWh";
resultadoEconomiaLed.textContent = economiaLed.toFixed(2) + "kwh";
resultadoEconomiaFinanceira.textContent = economiaFinanceira.toFixed(2) + " MT";
}
botaoCalcular.addEventListener("click",calcularConsumo)

