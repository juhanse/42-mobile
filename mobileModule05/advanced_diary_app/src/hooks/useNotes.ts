import { useContext } from "react";
import { NotesContext, NotesContextValue } from "../context/NotesContext";

export function useNotes(): NotesContextValue {
	const context = useContext(NotesContext);
	if (!context) {
		throw new Error("useNotes must be used within a NotesProvider");
	}
	return context;
}
