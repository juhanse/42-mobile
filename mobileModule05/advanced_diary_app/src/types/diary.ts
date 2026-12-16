export type OAuthProviderType = "google" | "github";

export type FeelingKey = "very_happy" | "happy" | "neutral" | "sad" | "angry";

export interface FeelingOption {
	key: FeelingKey;
	label: string;
	emoji: string;
	color: string;
}

export interface DiaryNote {
	id: string;
	user_id: string;
	usermail: string;
	date: string;
	title: string;
	icon: FeelingKey;
	text: string;
}

export interface CreateNoteInput {
	title: string;
	icon: FeelingKey;
	text: string;
}

export const FEELING_OPTIONS: readonly FeelingOption[] = [
	{ key: "very_happy", label: "Excited", emoji: "😄", color: "#43a047" },
	{ key: "happy", label: "Satisfied", emoji: "🙂", color: "#7cb342" },
	{ key: "neutral", label: "Neutral", emoji: "😐", color: "#fbc02d" },
	{ key: "sad", label: "Sad", emoji: "😢", color: "#1e88e5" },
	{ key: "angry", label: "Angry", emoji: "😠", color: "#e53935" },
];

export function getFeelingOption(key: FeelingKey): FeelingOption {
	return (
		FEELING_OPTIONS.find((item) => item.key === key) ?? FEELING_OPTIONS[2]
	);
}
