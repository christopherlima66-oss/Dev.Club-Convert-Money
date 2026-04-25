const convertButton = document.querySelector(".convert-button");
const currencySelect = document.querySelector(".currency-select");

function convertValues() {
  const inputCurrencyValue = Number(document.querySelector(".input-currency").value);
  const currencyValueToConvert = document.querySelector(".currency-value-to-convert"); // valor em real
  const currencyValueConverted = document.querySelector(".currency-value"); // valor convertido

  const dolarToday = 5.2;
  const euroToday = 7.9;

  if (!inputCurrencyValue) {
    alert("Por favor, insira um valor válido!");
    return;
  }

  // Atualiza o valor original sempre
  currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
  }).format(inputCurrencyValue);

  // Atualiza o valor convertido de acordo com a moeda selecionada
  if (currencySelect.value === "dolar") {
    currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD"
    }).format(inputCurrencyValue / dolarToday);
  } else if (currencySelect.value === "euro") {
    currencyValueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
      style: "currency",
      currency: "EUR"
    }).format(inputCurrencyValue / euroToday);
  }
}

function changeCurrency() {
  const currencyName = document.querySelector(".currency-name");
  const currencyImg = document.querySelector(".currency-img");

  if (currencySelect.value === "dolar") {
    currencyName.innerHTML = "Dólar Americano";
    currencyImg.src = "./assets/eua.png";
  } else if (currencySelect.value === "euro") {
    currencyName.innerHTML = "Euro";
    currencyImg.src = "./assets/euro.png";
  }

  convertValues();
}

currencySelect.addEventListener("change", changeCurrency);
convertButton.addEventListener("click", convertValues);