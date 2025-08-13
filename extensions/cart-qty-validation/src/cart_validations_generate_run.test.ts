import { describe, it, expect } from 'vitest';
import { cartValidationsGenerateRun } from './cart_validations_generate_run';
import { CartValidationsGenerateRunResult } from "../generated/api";

describe('cart checkout validation function - product max_qty metafield', () => {
  it('returns an error when quantity exceeds product metafield max_qty', () => {
    const result = cartValidationsGenerateRun({
      cart: {
        lines: [
          {
            quantity: 3,
            merchandise: {
              product: {
                metafield: {
                  value: "2"
                }
              }
            }
          } as any
        ]
      }
    } as any);
    const expected: CartValidationsGenerateRunResult = {
      operations: [
        {
          validationAdd: {
            errors: [
              {
                message: "You can only order up to 2 of this product",
                target: "$.cart"
              }
            ]
          }
        }
      ]
    };

    expect(result).toEqual(expected);
  });

  it('returns no errors when quantity is within product metafield max_qty', () => {
    const result = cartValidationsGenerateRun({
      cart: {
        lines: [
          {
            quantity: 2,
            merchandise: {
              product: {
                metafield: {
                  value: "2"
                }
              }
            }
          } as any
        ]
      }
    } as any);
    const expected: CartValidationsGenerateRunResult = {
      operations: [
        {
          validationAdd: {
            errors: []
          }
        }
      ]
    };

    expect(result).toEqual(expected);
  });
});