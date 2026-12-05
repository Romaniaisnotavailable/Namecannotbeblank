setTimeout(()=>{
    document.querySelector(".intro").style.display = "none";
    document.querySelector(".main-content").style.display = "block";
    document.body.style.overflow = "auto";
}, 4000);

let slideIndex = 1;
const acc = document.getElementsByClassName("accordeon");
const mainEl = document.querySelector("main");



function showSlide(n) {
    const slides = document.getElementsByClassName("slide");

    if (n >= slides.length) {
        slideIndex = 1;
    }

    if (n < 0) {
        slideIndex = slides.length - 1;
    }

    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    slides[slideIndex].style.display = "block";
}

function moveSlide(n) {
    showSlide(slideIndex += n);
}

function resetMainHeight() {
    if (!mainEl) return;
    mainEl.style.minHeight = "";
}

for (let i = 0; i < acc.length; i++) {
    const button = acc[i];
    const panel = button.nextElementSibling;

    button.addEventListener("click", function () {
        this.classList.toggle("active");

        const isOpen = Boolean(panel.style.maxHeight);

        if (isOpen) {
            panel.style.maxHeight = null;
            panel.style.paddingTop = "0px";
            panel.style.paddingBottom = "0px";
        } else {
            panel.style.paddingTop = "10px";
            panel.style.paddingBottom = "15px";
            panel.style.maxHeight = panel.scrollHeight + 30 + "px";
        }

        resetMainHeight();
    });

    panel.addEventListener("transitionend", resetMainHeight);
}

window.addEventListener("resize", resetMainHeight);


// Сколько единиц валюты дают за 1 USD (условные значения — замените на свои)
const RATES_PER_USD = {
  USD: 1,
  EUR: 0.92,
  KZT: 500
};

const amountInput = document.getElementById("fx-amount");
const resultInput = document.getElementById("fx-result");
const fromSelect = document.getElementById("fx-from");
const toSelect = document.getElementById("fx-to");
const swapBtn = document.getElementById("fx-swap");
const convertBtn = document.getElementById("fx-convert");
const clearBtn = document.getElementById("fx-clear");
const rateInfo = document.getElementById("fx-rate-info");

function getPairRate(from, to) {
  return RATES_PER_USD[to] / RATES_PER_USD[from];
}

function updateRateInfo() {
  const from = fromSelect.value;
  const to = toSelect.value;
  const rate = getPairRate(from, to);
  rateInfo.textContent = `1 ${from} = ${rate.toFixed(4).replace(/\.?0+$/, "")} ${to}`;
}

function convert() {
  const raw = amountInput.value.trim();
  if (raw === "") {
    resultInput.value = "";
    updateRateInfo();
    return;
  }

  const amount = parseFloat(raw);
  if (Number.isNaN(amount)) {
    resultInput.value = "";
    return;
  }

  const rate = getPairRate(fromSelect.value, toSelect.value);
  const converted = amount * rate;
  resultInput.value = converted.toFixed(2);
  updateRateInfo();
}

convertBtn.addEventListener("click", convert);
amountInput.addEventListener("input", convert);
fromSelect.addEventListener("change", convert);
toSelect.addEventListener("change", convert);

swapBtn.addEventListener("click", () => {
  const temp = fromSelect.value;
  fromSelect.value = toSelect.value;
  toSelect.value = temp;
  convert();
});

clearBtn.addEventListener("click", () => {
  amountInput.value = "";
  resultInput.value = "";
  updateRateInfo();
});

updateRateInfo();