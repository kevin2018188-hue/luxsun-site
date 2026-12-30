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
  products: {
    inverters: [
      { name: "1.2kVA Pure Sine Wave Inverter", spec: "12V DC · Pure Sine Wave", watt: 1200, note: "Ideal for homes & small shops", img: "assets/img/inverter.jpg" },
      { name: "2kVA Pure Sine Wave Inverter", spec: "12V DC · Pure Sine Wave", watt: 2000, note: "Home backup & basic loads" },
      { name: "4.2kVA Hybrid Inverter", spec: "24V DC · MPPT", watt: 4200, note: "Mid-range homes & small offices" },
      { name: "6.2kVA Hybrid Inverter", spec: "48V DC · MPPT", watt: 6200, note: "Full home solar system" },
      { name: "8.2kVA Hybrid Inverter", spec: "48V DC · MPPT", watt: 8200, note: "Larger homes & offices" },
      { name: "10.2kVA Hybrid Inverter", spec: "48V DC · MPPT", watt: 10200, note: "Commercial & multi-room" },
      { name: "12kVA Hybrid Inverter", spec: "48V DC · MPPT", watt: 12000, note: "High-capacity commercial" },
      { name: "20kVA Three-Phase Hybrid Inverter", spec: "48V DC · 3-Phase · MPPT", watt: 20000, note: "Large commercial & industrial" }
    ],
    batteries: [
      { name: "2.5kWh Lithium Battery", spec: "12V · LiFePO4", kwh: 2.5, note: "Compact home storage" },
      { name: "2.5kWh Lithium Battery", spec: "24V · LiFePO4", kwh: 2.5, note: "Pairs with 24V systems" },
      { name: "3kWh Lithium Battery", spec: "24V · LiFePO4", kwh: 3, note: "Space-saving wall mount" },
      { name: "5kWh Lithium Battery", spec: "24V / 48V · LiFePO4", kwh: 5, note: "Popular home storage" },
      { name: "6kWh Lithium Battery", spec: "24V / 48V · LiFePO4", kwh: 6, note: "Extended home backup" },
      { name: "8kWh Lithium Battery", spec: "24V · LiFePO4", kwh: 8, note: "Whole-home storage" },
      { name: "10kWh Lithium Battery", spec: "48V · LiFePO4", kwh: 10, note: "Extended runtime" },
      { name: "15kWh Lithium Battery", spec: "48V · LiFePO4", kwh: 15, note: "High-capacity storage" },
      { name: "16kWh Lithium Battery", spec: "48V · LiFePO4", kwh: 16, note: "Whole-home backup" }
    ]
  }
};
