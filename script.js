const formulario = document.querySelector('#formulario');
const valor = document.querySelector('#valor');
const origen = document.querySelector('#origen');
const destino = document.querySelector('#destino');
const boton = document.querySelector('#boton');
const resultado = document.querySelector('#resultado');

const NOMBRES = { C: 'Celsius', F: 'Fahrenheit', K: 'Kelvin' };

// Primero se pasa todo a Celsius y luego a la unidad de destino
const A_CELSIUS = {
  C: t => t,
  F: t => (t - 32) * 5 / 9,
  K: t => t - 273.15
};
const DESDE_CELSIUS = {
  C: c => c,
  F: c => c * 9 / 5 + 32,
  K: c => c + 273.15
};
const CERO_ABSOLUTO = { C: -273.15, F: -459.67, K: 0 };

function revisarCampos() {
  // Se compara con '' para que el 0 sea un valor válido
  boton.disabled = valor.value === '' || origen.value === '' || destino.value === '';
  resultado.textContent = ''; // evita mostrar un resultado desactualizado
}

function mostrar(texto, esError = false) {
  resultado.textContent = texto;
  resultado.classList.toggle('error', esError);
}

formulario.addEventListener('input', revisarCampos);

formulario.addEventListener('submit', evento => {
  evento.preventDefault(); // evita que la página se recargue
  const temperatura = Number(valor.value);
  const de = origen.value;
  const a = destino.value;

  if (!Number.isFinite(temperatura)) {
    mostrar('Ingresa un número válido.', true);
    return;
  }
  if (temperatura < CERO_ABSOLUTO[de]) {
    mostrar(`No puede ser menor que el cero absoluto (${CERO_ABSOLUTO[de]} ${NOMBRES[de]}).`, true);
    return;
  }

  const convertida = DESDE_CELSIUS[a](A_CELSIUS[de](temperatura));
  const redondeada = Number(convertida.toFixed(2));
  mostrar(`${temperatura} ${NOMBRES[de]} equivale a ${redondeada} ${NOMBRES[a]}`);
});

revisarCampos(); // estado inicial, incluso si el navegador restaura valores
