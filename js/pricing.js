(function () {
  "use strict";

  const CONFIG_MATRIX = {
    baseCurrency: "INR",
    annualDiscountMultiplier: 0.8,
    tiers: {
      starter:    { baseMonthlyINR: 749 },
      pro:        { baseMonthlyINR: 2399 },
      enterprise: { baseMonthlyINR: 8199 },
    },
    currencies: {
      INR: { symbol: "₹", rateFromINR: 1,      tariff: 1.0 },
      USD: { symbol: "$", rateFromINR: 1 / 83,  tariff: 1.03 },
      EUR: { symbol: "€", rateFromINR: 1 / 90,  tariff: 1.05 },
    },
  };

  const state = { billingCycle: "monthly", currency: "USD" };

  const priceNodes = {};
  document.querySelectorAll(".price-card").forEach((card) => {
    const tier = card.dataset.tier;
    priceNodes[tier] = {
      symbolEl:     card.querySelector('[data-role="symbol"]'),
      amountEl:     card.querySelector('[data-role="amount"]'),
      periodEl:     card.querySelector('[data-role="period"]'),
      annualNoteEl: card.querySelector('[data-role="annual-note"]'),
    };
  });

  function computePrice(tierKey, currencyKey, cycle) {
    const tier = CONFIG_MATRIX.tiers[tierKey];
    const currency = CONFIG_MATRIX.currencies[currencyKey];
    const monthlyBase = tier.baseMonthlyINR * currency.rateFromINR * currency.tariff;

    if (cycle === "monthly") {
      return { displayAmount: Math.round(monthlyBase), period: "/mo", annualNote: "" };
    }
    const annualTotal = monthlyBase * 12 * CONFIG_MATRIX.annualDiscountMultiplier;
    return {
      displayAmount: Math.round(annualTotal / 12),
      period: "/mo",
      annualNote: `Billed ${currency.symbol}${Math.round(annualTotal)} / year`,
    };
  }

  function renderPrices() {
    const currencySymbol = CONFIG_MATRIX.currencies[state.currency].symbol;
    Object.keys(priceNodes).forEach((tierKey) => {
      const result = computePrice(tierKey, state.currency, state.billingCycle);
      const nodes = priceNodes[tierKey];
      if (nodes.symbolEl.textContent !== currencySymbol) nodes.symbolEl.textContent = currencySymbol;
      nodes.amountEl.textContent = String(result.displayAmount);
      nodes.periodEl.textContent = result.period;
      nodes.annualNoteEl.textContent = result.annualNote || "\u00A0";
    });
  }

  const monthlyBtn    = document.getElementById("billingMonthly");
  const annualBtn     = document.getElementById("billingAnnual");
  const currencySelect = document.getElementById("currencySelect");

  function setBillingCycle(cycle) {
    if (state.billingCycle === cycle) return;
    state.billingCycle = cycle;
    monthlyBtn.classList.toggle("is-active", cycle === "monthly");
    annualBtn.classList.toggle("is-active",  cycle === "annual");
    monthlyBtn.setAttribute("aria-pressed", String(cycle === "monthly"));
    annualBtn.setAttribute("aria-pressed",  String(cycle === "annual"));
    renderPrices();
  }

  monthlyBtn.addEventListener("click", () => setBillingCycle("monthly"));
  annualBtn.addEventListener("click",  () => setBillingCycle("annual"));
  currencySelect.addEventListener("change", (e) => { state.currency = e.target.value; renderPrices(); });

  renderPrices();
})();
