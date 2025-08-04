// Complete currency list with all major world currencies
const currencyList = [
  "USD", "EUR", "GBP", "JPY", "AUD", "CAD", "CHF", "CNY", "SEK", "NZD",
  "MXN", "SGD", "HKD", "NOK", "INR", "KRW", "TRY", "RUB", "BRL", "ZAR",
  "DKK", "PLN", "THB", "IDR", "HUF", "CZK", "ILS", "CLP", "PHP", "AED",
  "COP", "SAR", "MYR", "RON", "BGN", "HRK", "PKR", "EGP", "VND", "BDT",
  "UAH", "ARS", "IQD", "LBP", "KWD", "OMR", "QAR", "BHD", "JOD", "LYD"
];

// Enhanced country flags mapping
const countryFlags = {
  "USD": "US", "EUR": "EU", "GBP": "GB", "JPY": "JP", "AUD": "AU", "CAD": "CA",
  "CHF": "CH", "CNY": "CN", "SEK": "SE", "NZD": "NZ", "MXN": "MX", "SGD": "SG",
  "HKD": "HK", "NOK": "NO", "INR": "IN", "KRW": "KR", "TRY": "TR", "RUB": "RU",
  "BRL": "BR", "ZAR": "ZA", "DKK": "DK", "PLN": "PL", "THB": "TH", "IDR": "ID",
  "HUF": "HU", "CZK": "CZ", "ILS": "IL", "CLP": "CL", "PHP": "PH", "AED": "AE",
  "COP": "CO", "SAR": "SA", "MYR": "MY", "RON": "RO", "BGN": "BG", "HRK": "HR",
  "PKR": "PK", "EGP": "EG", "VND": "VN", "BDT": "BD", "UAH": "UA", "ARS": "AR",
  "IQD": "IQ", "LBP": "LB", "KWD": "KW", "OMR": "OM", "QAR": "QA", "BHD": "BH",
  "JOD": "JO", "LYD": "LY"
};

// Currency names for better UX
const currencyNames = {
  "USD": "US Dollar",
  "EUR": "Euro",
  "GBP": "British Pound",
  "JPY": "Japanese Yen",
  "AUD": "Australian Dollar",
  "CAD": "Canadian Dollar",
  "CHF": "Swiss Franc",
  "CNY": "Chinese Yuan",
  "SEK": "Swedish Krona",
  "NZD": "New Zealand Dollar",
  "MXN": "Mexican Peso",
  "SGD": "Singapore Dollar",
  "HKD": "Hong Kong Dollar",
  "NOK": "Norwegian Krone",
  "INR": "Indian Rupee",
  "KRW": "South Korean Won",
  "TRY": "Turkish Lira",
  "RUB": "Russian Ruble",
  "BRL": "Brazilian Real",
  "ZAR": "South African Rand",
  "DKK": "Danish Krone",
  "PLN": "Polish Zloty",
  "THB": "Thai Baht",
  "IDR": "Indonesian Rupiah",
  "HUF": "Hungarian Forint",
  "CZK": "Czech Koruna",
  "ILS": "Israeli Shekel",
  "CLP": "Chilean Peso",
  "PHP": "Philippine Peso",
  "AED": "UAE Dirham",
  "COP": "Colombian Peso",
  "SAR": "Saudi Riyal",
  "MYR": "Malaysian Ringgit",
  "RON": "Romanian Leu",
  "BGN": "Bulgarian Lev",
  "HRK": "Croatian Kuna",
  "PKR": "Pakistani Rupee",
  "EGP": "Egyptian Pound",
  "VND": "Vietnamese Dong",
  "BDT": "Bangladeshi Taka",
  "UAH": "Ukrainian Hryvnia",
  "ARS": "Argentine Peso",
  "IQD": "Iraqi Dinar",
  "LBP": "Lebanese Pound",
  "KWD": "Kuwaiti Dinar",
  "OMR": "Omani Rial",
  "QAR": "Qatari Riyal",
  "BHD": "Bahraini Dinar",
  "JOD": "Jordanian Dinar",
  "LYD": "Libyan Dinar"
};


// Popular currency pairs for quick access
const popularPairs = [
  { from: "USD", to: "EUR" },
  { from: "USD", to: "GBP" },
  { from: "USD", to: "JPY" },
  { from: "EUR", to: "USD" },
  { from: "GBP", to: "USD" },
  { from: "USD", to: "INR" }
];
