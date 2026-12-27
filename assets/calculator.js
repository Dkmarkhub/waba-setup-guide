/* WhatsApp message cost calculator (pricing.html).
   Meta list rates effective 1 January 2027, before volume tiers, tax and provider fees.
   USD rows: [marketing, utility/authentication/service]. Update RATES when Meta publishes a new card. */
(() => {
  'use strict';
  const FREE_SERVICE_PER_NUMBER = 1000;
  const RATES = {
    USD: {
      'Argentina': [0.0618, 0.026], 'Bangladesh': [0.0732, 0.0037], 'Brazil': [0.0625, 0.0068],
      'Chile': [0.0889, 0.02], 'Colombia': [0.0125, 0.002], 'Egypt': [0.0644, 0.0036],
      'France': [0.0859, 0.03], 'Germany': [0.1365, 0.055], 'Hong Kong': [0.0732, 0.026],
      'Hungary': [0.086, 0.035], 'India': [0.009, 0.0012], 'Indonesia': [0.0327, 0.0199],
      'Iraq': [0.0341, 0.0079], 'Israel': [0.0353, 0.0053], 'Italy': [0.0795, 0.03],
      'Kazakhstan': [0.0604, 0.018], 'Kuwait': [0.0792, 0.044], 'Malaysia': [0.086, 0.014],
      'Mexico': [0.0397, 0.0085], 'Morocco': [0.0414, 0.023], 'Nepal': [0.0732, 0.0034],
      'Netherlands': [0.1597, 0.05], 'Nigeria': [0.0516, 0.0067], 'Oman': [0.0341, 0.0247],
      'Pakistan': [0.0473, 0.015], 'Peru': [0.0703, 0.03], 'Poland': [0.0366, 0.0122],
      'Qatar': [0.0341, 0.012], 'Romania': [0.086, 0.029], 'Russia': [0.0802, 0.04],
      'Saudi Arabia': [0.0576, 0.0107], 'Singapore': [0.0732, 0.016], 'South Africa': [0.0379, 0.0095],
      'Spain': [0.0707, 0.02], 'Sri Lanka': [0.0732, 0.002], 'Turkey': [0.0109, 0.0009],
      'Ukraine': [0.086, 0.0298], 'United Arab Emirates': [0.0576, 0.0157], 'United Kingdom': [0.0635, 0.022],
      'North America': [0.025, 0.0034], 'Rest of Africa': [0.0225, 0.004],
      'Rest of Asia Pacific': [0.0842, 0.0113], 'Rest of Central & Eastern Europe': [0.086, 0.0212],
      'Rest of Latin America': [0.074, 0.0113], 'Rest of Middle East': [0.0392, 0.0091],
      'Rest of Western Europe': [0.0592, 0.0171], 'Other': [0.0604, 0.0077]
    },
    INR: { 'India': [0.8631, 0.115] }
  };
  const GROUPS = {
    'North America': 'Canada|United States',
    'Rest of Africa': 'Algeria|Angola|Benin|Botswana|Burkina Faso|Burundi|Cameroon|Chad|Republic of the Congo|Eritrea|Eswatini|Ethiopia|Gabon|Gambia|Ghana|Guinea-Bissau|Ivory Coast|Kenya|Lesotho|Liberia|Libya|Madagascar|Malawi|Mali|Mauritania|Mozambique|Namibia|Niger|Rwanda|Senegal|Sierra Leone|Somalia|South Sudan|Sudan|Tanzania|Togo|Tunisia|Uganda|Zambia|Zimbabwe',
    'Rest of Asia Pacific': 'Afghanistan|Australia|Cambodia|China|Japan|Laos|Mongolia|New Zealand|Papua New Guinea|Philippines|Taiwan|Tajikistan|Thailand|Turkmenistan|Uzbekistan|Vietnam',
    'Rest of Central & Eastern Europe': 'Albania|Armenia|Azerbaijan|Belarus|Bulgaria|Croatia|Czech Republic|Georgia|Greece|Latvia|Lithuania|Moldova|North Macedonia|Serbia|Slovakia|Slovenia',
    'Rest of Western Europe': 'Austria|Belgium|Denmark|Finland|Ireland|Norway|Portugal|Sweden|Switzerland',
    'Rest of Latin America': 'Bolivia|Costa Rica|Dominican Republic|Ecuador|El Salvador|Guatemala|Haiti|Honduras|Jamaica|Nicaragua|Panama|Paraguay|Puerto Rico|Uruguay|Venezuela',
    'Rest of Middle East': 'Bahrain|Jordan|Lebanon|Yemen'
  };
  const root = document.querySelector('[data-global-calculator]');
  if (!root) return;
  const $ = s => root.querySelector(s);
  const market = {};
  Object.keys(RATES.USD).forEach(m => { if (!GROUPS[m] && m !== 'Other') market[m] = m; });
  Object.entries(GROUPS).forEach(([m, list]) => list.split('|').forEach(c => { market[c] = m; }));
  const country = $('[name="country"]'), currency = $('[name="currency"]');
  country.replaceChildren(...Object.keys(market).sort((a, b) => a.localeCompare(b, 'en')).map(c => new Option(c, c)), new Option('Any other country', 'Other'));
  market.Other = 'Other';
  country.value = 'India';
  const count = name => {
    const n = Math.floor(Number($(`[name="${name}"]`).value));
    return Number.isFinite(n) && n > 0 ? n : 0;
  };
  const text = (sel, value) => { $(sel).textContent = value; };
  function update() {
    const m = market[country.value], inr = currency.querySelector('[value="INR"]');
    inr.disabled = !RATES.INR[m];
    if (inr.disabled && currency.value === 'INR') currency.value = 'USD';
    const cur = currency.value, [marketing, other] = RATES[cur][m];
    const money = (n, digits = 2) => new Intl.NumberFormat(cur === 'INR' ? 'en-IN' : 'en-US', { style: 'currency', currency: cur, minimumFractionDigits: digits, maximumFractionDigits: digits }).format(n);
    const numbers = Math.max(1, count('numbers')), service = count('service');
    const free = Math.min(service, numbers * FREE_SERVICE_PER_NUMBER);
    const cost = { marketing: count('marketing') * marketing, utility: count('utility') * other, auth: count('auth') * other, service: (service - free) * other };
    Object.entries(cost).forEach(([k, v]) => text(`[data-cost="${k}"]`, money(v)));
    text('[data-total]', money(Object.values(cost).reduce((a, b) => a + b, 0)));
    text('[data-rates]', `Rates used: marketing ${money(marketing, 4)}; utility, authentication and service ${money(other, 4)} per delivered message.`);
    text('[data-free-service]', `${free.toLocaleString('en-US')} service messages are free (1,000 per business phone number each month, assuming an even split).`);
    const notes = [];
    if (m !== country.value) notes.push(m === 'Other' ? 'Meta charges its “Other” rate for countries it does not list.' : `${country.value} is in Meta’s “${m}” pricing group.`);
    if (inr.disabled) notes.push('Rupee rates are available here only for messages to India, so this estimate is in US dollars.');
    if (country.value === 'United States') notes.push('WhatsApp does not currently deliver marketing templates to US numbers.');
    text('[data-market-note]', notes.join(' '));
  }
  root.addEventListener('input', update);
  root.addEventListener('change', update);
  update();
})();
