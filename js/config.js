/* ============================================================
   LUXSUN Energy — Site configuration
   Edit these values before going live.
   ============================================================ */

window.LUXSUN = {
  // WhatsApp Business number, international format, digits only
  // Nigeria: +234 816 335 1016
  whatsapp: "2348163351016",

  // Primary contact email for the inquiry form
  email: "luxsun.jason@gmail.com",

  // WhatsApp fallback message (used when the form submission
  // fails to save, so the lead is never lost)
  defaultMessage:
    "Hello LUXSUN Energy! I'm interested in your solar inverters and lithium batteries. Please contact me.",

  // Brand identity
  brand: "LUXSUN Energy",
  domain: "luxsunenergy.com",
  location: "Nigeria",

  // Products — inverters & lithium batteries
  // wa(text) builds a WhatsApp deep link with a prefilled message
  products: {
    inverters: [
      { name: "1.2kVA Pure Sine Wave Inverter", spec: "12V DC · 1.2kVA · Pure Sine Wave", watt: 1200, note: "Ideal for homes & small shops", img: "assets/img/inverter.jpg" },
      { name: "2kVA Pure Sine Wave Inverter", spec: "12V DC · 2kVA · Pure Sine Wave", watt: 2000, note: "Home backup & basic loads" },
      { name: "4.2kVA Hybrid Inverter", spec: "24V DC · 4.2kVA · MPPT", watt: 4200, note: "Mid-range homes & small offices" },
      { name: "6.2kVA Hybrid Inverter", spec: "48V DC · 6.2kVA · MPPT", watt: 6200, note: "Full home solar system" },
      { name: "8.2kVA Hybrid Inverter", spec: "48V DC · 8.2kVA · MPPT", watt: 8200, note: "Larger homes & offices" },
      { name: "10.2kVA Hybrid Inverter", spec: "48V DC · 10.2kVA · MPPT", watt: 10200, note: "Commercial & multi-room" },
      { name: "12kVA Hybrid Inverter", spec: "48V DC · 12kVA · MPPT", watt: 12000, note: "High-capacity commercial" }
    ],
    batteries: [
      { name: "2.56kWh Lithium Battery", spec: "12V · LiFePO4", kwh: 2.56, note: "Compact home storage" },
      { name: "2.56kWh Lithium Battery", spec: "24V · LiFePO4", kwh: 2.56, note: "Pairs with 24V systems" },
      { name: "5kWh Lithium Battery", spec: "24V · LiFePO4", kwh: 5, note: "Popular home storage" },
      { name: "5kWh Lithium Battery", spec: "48V · LiFePO4", kwh: 5, note: "Standard 48V home storage" },
      { name: "10kWh Lithium Battery", spec: "48V · LiFePO4", kwh: 10, note: "Extended runtime" },
      { name: "16kWh Lithium Battery", spec: "48V · LiFePO4", kwh: 16, note: "Whole-home backup" }
    ]
  }
};
