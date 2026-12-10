import { Operator, Token, OPERATORS,MAX_EXPRESSION_LENGTH, KeyLabel, ControlKey } from "./calculator";

function isDigitChar(ch: string): boolean {
	return ch >= "0" && ch <= "9";
}

function isOperator(value: string): value is Operator {
	return OPERATORS.has(value as Operator);
}

function tokenize(expression: string): Token[] | null {
	const tokens: Token[] = [];
	let index = 0;

	while (index < expression.length) {
		const ch = expression[index];

		if (ch === " " || ch === "\t") {
			index += 1;
			continue;
		}

		const previous = tokens.length > 0 ? tokens[tokens.length - 1] : null;
		const isUnaryMinus = ch === "-" && (!previous || previous.type === "op");

		if (isDigitChar(ch) || ch === "." || isUnaryMinus) {
			let rawNumber = "";

			if (isUnaryMinus) {
				rawNumber += "-";
				index += 1;
				const nextChar = expression[index];
				if (!nextChar || (!isDigitChar(nextChar) && nextChar !== ".")) {
					return null;
				}
			}

			let hasDecimalPoint = false;
			let hasDigit = false;

			while (index < expression.length) {
				const current = expression[index];
				if (isDigitChar(current)) {
					rawNumber += current;
					hasDigit = true;
					index += 1;
				} else if (current === "." && !hasDecimalPoint) {
					rawNumber += current;
					hasDecimalPoint = true;
					index += 1;
				} else {
					break;
				}
			}

			if (!hasDigit) {
				return null;
			}

			const parsed = Number(rawNumber);
			if (!Number.isFinite(parsed)) {
				return null;
			}

			tokens.push({ type: "num", value: parsed });
			continue;
		}

		if (isOperator(ch)) {
			tokens.push({ type: "op", value: ch });
			index += 1;
			continue;
		}

		return null;
	}

	if (tokens.length === 0 || tokens[tokens.length - 1].type === "op") {
		return null;
	}

	return tokens;
}

function evaluateTokens(tokens: Token[]): string {
	const intermediate: Array<number | Operator> = [];
	let index = 0;

	while (index < tokens.length) {
		const current = tokens[index];

		if (current.type === "num") {
			intermediate.push(current.value);
			index += 1;
		} else if (current.value === "*" || current.value === "/") {
			const left = intermediate.pop();
			const rightToken = tokens[index + 1];

			if (typeof left !== "number" || !rightToken || rightToken.type !== "num") {
				throw new Error("Invalid expression");
			}

			if (current.value === "/") {
				if (rightToken.value === 0) {
				throw new Error("Division by zero");
				}
				intermediate.push(left / rightToken.value);
			} else {
				intermediate.push(left * rightToken.value);
			}

			index += 2;
		} else {
			intermediate.push(current.value);
			index += 1;
		}
	}

	const first = intermediate[0];
	if (typeof first !== "number") {
		throw new Error("Invalid expression");
	}

	let accumulator: number = first;
	let cursor = 1;

	while (cursor < intermediate.length) {
		const op = intermediate[cursor];
		const rhs = intermediate[cursor + 1];

		if ((op !== "+" && op !== "-") || typeof rhs !== "number") {
			throw new Error("Invalid expression");
		}

		accumulator = op === "+" ? accumulator + rhs : accumulator - rhs;
		cursor += 2;
	}

	if (!Number.isFinite(accumulator)) {
		throw new Error("Overflow");
	}

	const normalized = Math.abs(accumulator) < 1e12 ? Number(accumulator.toPrecision(12)) : accumulator;

	return String(normalized);
}

export function evaluateExpression(expression: string): string {
	try {
		const trimmed = expression.trim();
		if (!trimmed) {
			return "0";
		}

		const tokens = tokenize(trimmed);
		if (!tokens) {
			return "Error";
		}

		return evaluateTokens(tokens);
	} catch {
		return "Error";
	}
}

export function appendKeyToExpression(currentExpression: string, key: Exclude<KeyLabel, ControlKey | "">): string {
	if (currentExpression.length >= MAX_EXPRESSION_LENGTH) {
		return currentExpression;
	}

	if (key === ".") {
		const segments = currentExpression.split(/[+\-*/]/);
		const activeSegment = segments[segments.length - 1] ?? "";
		if (activeSegment.includes(".")) {
			return currentExpression;
		}
	}

	if (isOperator(key)) {
		const lastChar = currentExpression[currentExpression.length - 1] ?? "";
		if (isOperator(lastChar)) {
			if (key === "-" && lastChar !== "-") {
				return `${currentExpression}${key}`;
			}
			return `${currentExpression.slice(0, -1)}${key}`;
		}
	}

	if (currentExpression === "0") {
		if (key === "00") {
			return "0";
		}
		if (key === ".") {
			return "0.";
		}
		if (isOperator(key)) {
			return key === "-" ? "-" : `0${key}`;
		}
		return key;
	}

	if (currentExpression === "-") {
		if (isOperator(key) || key === "00") {
			return currentExpression;
		}
		if (key === ".") {
			return "-0.";
		}
		return `${currentExpression}${key}`;
	}

	return `${currentExpression}${key}`;
}
