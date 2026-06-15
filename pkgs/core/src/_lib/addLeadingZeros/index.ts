export function addLeadingZeros(number: number, targetLength: number): `${"-" | ""}${number}` {
	if (!Number.isFinite(number satisfies number)) {
		throw new Error("Expected a finite number");
	}

	const sign = number < 0 ? "-" : "";
	const output = Math.abs(number).toString().padStart(targetLength, "0") as `${number}`;
	return `${sign}${output}`;
}
