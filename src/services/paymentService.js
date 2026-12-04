/**
 * Servicio de integración de pasarelas de pago (Arquitectura lista para producción).
 * Nota: No ejecuta cobros simulados ni procesa tarjetas reales sin credenciales activas.
 */

export const PAYMENT_METHODS = [
  {
    id: 'wompi',
    name: 'Wompi (PSE, Nequi, Tarjetas)',
    description: 'Pasarela colombiana lista para integración vía llave pública.',
    configured: false,
  },
  {
    id: 'mercadopago',
    name: 'Mercado Pago Checkout Pro',
    description: 'Redirección segura con SDK oficial y webhooks.',
    configured: false,
  },
  {
    id: 'contraentrega',
    name: 'Pago Contra Entrega / Transferencia Directa',
    description: 'Genera orden de reserva verificable por asesor comercial.',
    configured: true,
  },
];

export const prepareOrderPayload = ({ customer, items, shippingQuote, subtotal, total, paymentMethod }) => {
  return {
    orderDraftId: `MZ-${Date.now().toString(36).toUpperCase()}`,
    createdAt: new Date().toISOString(),
    environment: 'demo-sandbox',
    paymentGatewayStatus:
      paymentMethod === 'contraentrega'
        ? 'RESERVATION_READY'
        : 'GATEWAY_INTEGRATION_REQUIRED',
    customer,
    items: items.map((item) => ({
      sku: item.sku,
      name: item.name,
      quantity: item.quantity,
      unitPrice: item.price,
      compatibility: item.compatibleModels,
    })),
    shipping: shippingQuote,
    currency: 'COP',
    subtotal,
    total,
  };
};
