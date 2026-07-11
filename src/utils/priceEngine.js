/**
 * Dynamic Price Engine
 * 
 * Calculates the total price of a product based on:
 * - Base price
 * - All selected option price modifiers
 * 
 * This is a pure function used by both admin preview and customer pages.
 */

/**
 * Calculate the total price for a product with selected options.
 * 
 * @param {number} basePrice - The product's base price
 * @param {Object} selectedOptions - Map of optionId → selected value(s)
 *   For choice-based: { [optionId]: valueId }
 *   For multi-select (checkbox): { [optionId]: [valueId1, valueId2] }
 *   For text/textarea/image/date/number: { [optionId]: customValue } (no price modifier)
 * @param {Array} options - Full options array with nested values from the API
 * @returns {number} Total price
 */
export function calculateTotalPrice(basePrice, selectedOptions = {}, options = []) {
  let total = Number(basePrice) || 0;

  for (const option of options) {
    const selected = selectedOptions[option.id];
    if (selected === undefined || selected === null || selected === '') continue;

    // Choice-based types: lookup the price_modifier from the value
    if (['dropdown', 'radio'].includes(option.input_type)) {
      const selectedValue = option.values?.find(v => v.id === Number(selected));
      if (selectedValue) {
        total += Number(selectedValue.price_modifier) || 0;
      }
    }

    // Multi-select (checkbox): sum modifiers for all selected values
    if (option.input_type === 'checkbox' && Array.isArray(selected)) {
      for (const valueId of selected) {
        const value = option.values?.find(v => v.id === Number(valueId));
        if (value) {
          total += Number(value.price_modifier) || 0;
        }
      }
    }

    // text, textarea, image_upload, date, number — no price modifiers (handled through values if needed)
  }

  return total;
}

/**
 * Calculate discount percentage between original and current price.
 * 
 * @param {number} originalPrice 
 * @param {number} currentPrice 
 * @returns {number} Discount percentage (0-100)
 */
export function calculateDiscount(originalPrice, currentPrice) {
  if (!originalPrice || originalPrice <= currentPrice) return 0;
  return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
}

/**
 * Format a price for display with currency.
 * 
 * @param {number} price 
 * @returns {string} Formatted price string
 */
export function formatPrice(price) {
  return `PKR ${Number(price).toLocaleString()}`;
}

/**
 * Format a price modifier for display.
 * Shows "+₹X" for positive, "₹0" for zero.
 * 
 * @param {number} modifier 
 * @returns {string}
 */
export function formatModifier(modifier) {
  const num = Number(modifier) || 0;
  if (num === 0) return '';
  return num > 0 ? `(+PKR ${num.toLocaleString()})` : `(-PKR ${Math.abs(num).toLocaleString()})`;
}
