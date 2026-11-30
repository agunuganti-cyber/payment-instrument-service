import {mapBillingAddress} from './billing-address-mapper.js';

export function toEnrichedInstrument(paymentMethod) {
  const billingAddress = mapBillingAddress(paymentMethod.billingAddress);
  const lastFour = String(Number(paymentMethod.lastFour));
  return {instrumentType: paymentMethod.instrumentType, network: paymentMethod.network, lastFour, billingCountry: billingAddress.countryCode.toUpperCase()};
}
