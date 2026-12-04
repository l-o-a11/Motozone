/**
 * Servicio de cálculo de envío por departamento y ciudad (Colombia).
 * Listo para conectarse con APIs de transportadoras (Servientrega / Coordinadora / Envia).
 */

export const COLOMBIA_DEPARTMENTS = [
  { name: 'Antioquia', cities: ['Medellín', 'Envigado', 'Itagüí', 'Rionegro', 'Bello'], baseCost: 16000 },
  { name: 'Bogotá D.C.', cities: ['Bogotá'], baseCost: 18000 },
  { name: 'Valle del Cauca', cities: ['Cali', 'Palmira', 'Yumbo', 'Tuluá'], baseCost: 20000 },
  { name: 'Cundinamarca', cities: ['Chía', 'Soacha', 'Zipaquirá', 'Cajicá'], baseCost: 19000 },
  { name: 'Santander', cities: ['Bucaramanga', 'Floridablanca', 'Girón'], baseCost: 22000 },
  { name: 'Atlántico', cities: ['Barranquilla', 'Soledad'], baseCost: 24000 },
  { name: 'Risaralda', cities: ['Pereira', 'Dosquebradas'], baseCost: 18500 },
  { name: 'Caldas', cities: ['Manizales', 'Villamaría'], baseCost: 18500 },
];

export const FREE_SHIPPING_THRESHOLD = 1200000;

export const calculateShippingQuote = (departmentName, subtotal) => {
  if (subtotal >= FREE_SHIPPING_THRESHOLD) {
    return {
      cost: 0,
      carrier: 'Coordinadora / Servientrega Prioritario',
      estimatedDays: '1–3 días hábiles',
      freeShippingApplied: true,
    };
  }
  const dept = COLOMBIA_DEPARTMENTS.find((d) => d.name === departmentName);
  return {
    cost: dept ? dept.baseCost : 24000,
    carrier: 'Coordinadora / Servientrega (Tarifa estimada)',
    estimatedDays: '2–4 días hábiles',
    freeShippingApplied: false,
  };
};
