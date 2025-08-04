class CurrencyConverter {
  constructor() {
    this.initializeElements();
    this.loadCurrencies();
    this.attachEventListeners();
    this.loadPopularRates();
  }

  initializeElements() {
    this.fromCurrency = document.getElementById("fromCurrency");
    this.toCurrency = document.getElementById("toCurrency");
    this.fromFlag = document.getElementById("fromFlag");
    this.toFlag = document.getElementById("toFlag");
    this.amountInput = document.getElementById("amount");
    this.resultDiv = document.getElementById("result");
    this.resultText = this.resultDiv.querySelector(".result-text");
    this.loadingSpinner = document.getElementById("loadingSpinner");
    this.form = document.getElementById("converterForm");
    this.swapButton = document.getElementById("swapButton");
    this.convertButton = document.getElementById("convertButton");
    this.rateTimestamp = document.getElementById("rateTimestamp");
    this.ratesGrid = document.getElementById("ratesGrid");
  }

  loadCurrencies() {
    // Clear existing options
    this.fromCurrency.innerHTML = '<option value="">Select Currency</option>';
    this.toCurrency.innerHTML = '<option value="">Select Currency</option>';

    currencyList.forEach((code) => {
      const name = currencyNames[code] || code;
      
      const option1 = document.createElement("option");
      option1.value = code;
      option1.textContent = `${code} - ${name}`;

      const option2 = document.createElement("option");
      option2.value = code;
      option2.textContent = `${code} - ${name}`;

      this.fromCurrency.appendChild(option1);
      this.toCurrency.appendChild(option2);
    });

    // Set default values
    this.fromCurrency.value = "USD";
    this.toCurrency.value = "INR";
    this.updateFlag(this.fromCurrency, this.fromFlag);
    this.updateFlag(this.toCurrency, this.toFlag);
  }

  updateFlag(selectElement, flagImg) {
    const code = selectElement.value;
    const country = countryFlags[code];
    if (country) {
      flagImg.src = `https://flagsapi.com/${country}/flat/64.png`;
      flagImg.alt = `${code} flag`;
    } else {
      flagImg.src = "https://flagsapi.com/UN/flat/64.png";
      flagImg.alt = "Default flag";
    }
  }

  showLoading() {
    this.loadingSpinner.style.display = "block";
    this.resultText.style.display = "none";
    this.convertButton.disabled = true;
    this.resultDiv.className = "result-card";
  }

  hideLoading() {
    this.loadingSpinner.style.display = "none";
    this.resultText.style.display = "block";
    this.convertButton.disabled = false;
  }

  showError(message) {
    this.hideLoading();
    this.resultText.textContent = message;
    this.resultText.className = "result-text error";
    this.resultDiv.className = "result-card error";
  }

  showSuccess(message) {
    this.hideLoading();
    this.resultText.textContent = message;
    this.resultText.className = "result-text success";
    this.resultDiv.className = "result-card success";
    this.updateTimestamp();
  }

  updateTimestamp() {
    const now = new Date();
    this.rateTimestamp.textContent = `Last updated: ${now.toLocaleString()}`;
  }

  async fetchExchangeRate(from, to, amount) {
    const apis = [
      {
        name: "ExchangeRate-API",
        url: `https://api.exchangerate-api.com/v4/latest/${from}`,
        parseRate: (data) => data.rates[to]
      },
      {
        name: "Fawaz API",
        url: `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${from.toLowerCase()}.json`,
        parseRate: (data) => data[from.toLowerCase()][to.toLowerCase()]
      },
      {
        name: "FreeCurrencyAPI",
        url: `https://api.freecurrencyapi.com/v1/latest?apikey=fca_live_YOUR_API_KEY&base_currency=${from}&currencies=${to}`,
        parseRate: (data) => data.data[to]
      }
    ];

    for (const api of apis) {
      try {
        const response = await fetch(api.url);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        
        const data = await response.json();
        const rate = api.parseRate(data);
        
        if (rate && !isNaN(rate)) {
          return rate * amount;
        }
      } catch (error) {
        console.warn(`${api.name} failed:`, error.message);
        continue;
      }
    }

    throw new Error("All currency APIs failed");
  }

  async convertCurrency(e) {
    e.preventDefault();
    
    const amount = parseFloat(this.amountInput.value);
    const from = this.fromCurrency.value;
    const to = this.toCurrency.value;

    // Validation
    if (!amount || amount <= 0) {
      this.showError("Please enter a valid amount");
      return;
    }

    if (!from || !to) {
      this.showError("Please select both currencies");
      return;
    }

    if (from === to) {
      this.showSuccess(`${amount} ${from} = ${amount} ${to}`);
      return;
    }

    this.showLoading();

    try {
      const result = await this.fetchExchangeRate(from, to, amount);
      const rate = result / amount;
      
      this.showSuccess(
        `${amount.toLocaleString()} ${from} = ${result.toLocaleString(undefined, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 6
        })} ${to}`
      );
      
      // Update rate info
      this.updateRateInfo(from, to, rate);
      
    } catch (error) {
      console.error("Conversion failed:", error);
      this.showError("Unable to fetch exchange rates. Please try again.");
    }
  }

  updateRateInfo(from, to, rate) {
    const info = document.querySelector('.rate-source');
    info.textContent = `1 ${from} = ${rate.toFixed(6)} ${to}`;
  }

  swapCurrencies() {
    const fromValue = this.fromCurrency.value;
    const toValue = this.toCurrency.value;
    
    this.fromCurrency.value = toValue;
    this.toCurrency.value = fromValue;
    
    this.updateFlag(this.fromCurrency, this.fromFlag);
    this.updateFlag(this.toCurrency, this.toFlag);
    
    // Auto-convert if both currencies are selected
    if (fromValue && toValue) {
      this.convertCurrency(new Event('submit'));
    }
  }

  async loadPopularRates() {
    try {
      const ratesPromises = popularPairs.map(async (pair) => {
        try {
          const rate = await this.fetchExchangeRate(pair.from, pair.to, 1);
          return {
            pair: `${pair.from}/${pair.to}`,
            rate: rate.toFixed(4)
          };
        } catch (error) {
          return null;
        }
      });

      const rates = await Promise.all(ratesPromises);
      const validRates = rates.filter(Boolean);

      if (validRates.length > 0) {
        this.displayPopularRates(validRates);
      }
    } catch (error) {
      console.warn("Failed to load popular rates:", error);
    }
  }

  displayPopularRates(rates) {
    this.ratesGrid.innerHTML = rates.map(({ pair, rate }) => `
      <div class="rate-item">
        <span class="rate-pair">${pair}</span>
        <span class="rate-value">${rate}</span>
      </div>
    `).join('');
  }

  attachEventListeners() {
    this.form.addEventListener("submit", (e) => this.convertCurrency(e));
    this.fromCurrency.addEventListener("change", () => this.updateFlag(this.fromCurrency, this.fromFlag));
    this.toCurrency.addEventListener("change", () => this.updateFlag(this.toCurrency, this.toFlag));
    this.swapButton.addEventListener("click", () => this.swapCurrencies());
    
    // Auto-convert on amount change (with debounce)
    let timeoutId;
    this.amountInput.addEventListener("input", () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        if (this.fromCurrency.value && this.toCurrency.value && this.amountInput.value) {
          this.convertCurrency(new Event('submit'));
        }
      }, 1000);
    });
  }
}

// Initialize the converter when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  new CurrencyConverter();
});

// Add some utility functions for enhanced UX
function formatNumber(num) {
  return new Intl.NumberFormat().format(num);
}

function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}
