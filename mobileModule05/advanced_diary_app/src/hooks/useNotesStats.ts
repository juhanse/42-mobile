import { useMemo } from "react";
import { FEELING_OPTIONS } from "../types/diary";
import { DiaryNote, FeelingOption } from "../types/diary";

export interface FeelingStatItem {
	feeling: FeelingOption;
	count: number;
	percentage: number;
}

export interface NotesStatsResult {
	latestTwoNotes: DiaryNote[];
	totalCount: number;
	feelingStats: FeelingStatItem[];
}

export function useNotesStats(notes: DiaryNote[]): NotesStatsResult {
	return useMemo(() => {
		const totalCount = notes.length;
		const latestTwoNotes = notes.slice(0, 2);

		const feelingStats: FeelingStatItem[] = FEELING_OPTIONS.map(
			(feeling) => {
				const count = notes.filter(
					(note) => note.icon === feeling.key
				).length;
				const percentage =
					totalCount === 0 ? 0 : Math.round((count / totalCount) * 100);
				return {
					feeling,
					count,
					percentage,
				};
			}
		);

		return {
			latestTwoNotes,
			totalCount,
			feelingStats,
		};
	}, [notes]);
}
