// ES Modules (browser / modern JS with type="module")
// Named export example:
// export const taxRate = 0.05;
// export function calcTotal(price) {
//   return price + price * taxRate;
// }
//
// Import example:
// import { calcTotal } from './pricing.js';

// CommonJS (Node.js style)
// Export example:
// function formatLabel(text) {
//   return `[INFO] ${text}`;
// }
// module.exports = { formatLabel };
//
// Import example:
// const { formatLabel } = require('./formatter');

const moduleNotes = {
  esModules: 'Static imports, native browser support with type="module", hoisted.',
  commonJs: 'Dynamic require() calls, widely used in older/standard Node.js packages.'
};

console.log(moduleNotes.esModules);
console.log(moduleNotes.commonJs);
