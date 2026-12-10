export type Cents = number & { readonly __brand: "Cents" };

export function cents(n: number): Cents {
	if (!Number.isSafeInteger(n) || n < 0)
		throw new RangeError("cents must be a non-negative safe integer");
	return n as Cents;
}
