export type Operator = "+" | "-" | "*" | "/";

export type ControlKey = "C" | "AC" | "=";

export type DigitKey = "0" | "00" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9";

export type KeyLabel = DigitKey | "." | Operator | ControlKey | "";

export type Token = { type: "num"; value: number } | { type: "op"; value: Operator };

export interface DisplayFontSizes {
	expression: number;
	result: number;
}

export const KEYPAD_ROWS: KeyLabel[][] = [
	["7", "8", "9", "C", "AC"],
	["4", "5", "6", "+", "-"],
	["1", "2", "3", "*", "/"],
	["0", ".", "00", "=", ""],
];

export const OPERATORS: ReadonlySet<Operator> = new Set<Operator>(["+", "-", "*", "/"]);

export const MAX_EXPRESSION_LENGTH = 60;
