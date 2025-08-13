import type {
  CartValidationsGenerateRunInput,
  CartValidationsGenerateRunResult,
  ValidationError,
} from "../generated/api";

export function cartValidationsGenerateRun(input: CartValidationsGenerateRunInput): CartValidationsGenerateRunResult {
  const errors: ValidationError[] = [];

  for (const line of input.cart.lines) {
    const quantity = line.quantity ?? 0;

    // ProductVariant -> Product -> metafield(custom.max_qty)
    const product = (line.merchandise && (line.merchandise as any).product) || undefined;
    const metafield = product && product.metafield || undefined;
    const maxQtyRaw = metafield && metafield.value || undefined;
    const maxQty = maxQtyRaw != null ? Number(maxQtyRaw) : undefined;

    if (typeof maxQty === "number" && Number.isFinite(maxQty)) {
      if (quantity > maxQty) {
        errors.push({
          message: `You can only order up to ${maxQty} of this product`,
          target: "$.cart",
        });
      }
    }
  }

  const operations = [
    {
      validationAdd: {
        errors
      },
    },
  ];

  return { operations };
};