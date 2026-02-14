export function formatCurrency(priceCents) {
 return (Math.round(priceCents) / 100).toFixed(2);

}

export default formatCurrency;  //We can just import tye name without {}  Can only be used to import one thing