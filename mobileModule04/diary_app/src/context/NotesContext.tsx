import {
	createContext,
	ReactNode,
	useCallback,
	useEffect,
	useState,
} from "react";
import { useAuth } from "../hooks/useAuth";
import { supabase } from "../utils/supabase";
import { CreateNoteInput, DiaryNote } from "../types/diary";

export interface NotesContextValue {
	notes: DiaryNote[];
	isLoading: boolean;
	isMutating: boolean;
	notesError: string | null;
	refreshNotes: () => Promise<void>;
	createNote: (input: CreateNoteInput) => Promise<boolean>;
	deleteNote: (id: string) => Promise<void>;
}

export const NotesContext = createContext<NotesContextValue | undefined>(
	undefined
);

interface NotesProviderProps {
	children: ReactNode;
}

export function NotesProvider({ children }: NotesProviderProps) {
    const { user } = useAuth();
    const [notes, setNotes] = useState<DiaryNote[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [isMutating, setIsMutating] = useState<boolean>(false);
    const [notesError, setNotesError] = useState<string | null>(null);

    const refreshNotes = useCallback(async (): Promise<void> => {
        if (!user) {
            setNotes([]);
            return;
        }

        setIsLoading(true);
        setNotesError(null);

        try {
            const { data, error } = await supabase
                .from("notes")
                .select("id, user_id, usermail, date, title, icon, text")
                .eq("user_id", user.id)
                .order("date", { ascending: false });

            if (error) {
                throw new Error(error.message);
            }

            setNotes((data as DiaryNote[]) ?? []);
        } catch (err) {
            setNotesError(
                err instanceof Error ? err.message : "Failed to load entries"
            );
        } finally {
            setIsLoading(false);
        }
    }, [user]);

    useEffect(() => {
        void refreshNotes();
    }, [refreshNotes]);

    const createNote = useCallback(
        async (input: CreateNoteInput): Promise<boolean> => {
            if (!user) {
                return false;
            }

            setIsMutating(true);
            setNotesError(null);

            try {
                const { data, error } = await supabase
                    .from("notes")
                    .insert({
                        user_id: user.id,
                        usermail: user.email ?? "",
                        date: new Date().toISOString(),
                        title: input.title.trim(),
                        icon: input.icon,
                        text: input.text.trim(),
                    })
                    .select("id, user_id, usermail, date, title, icon, text")
                    .single();

                if (error || !data) {
                    throw new Error(error?.message ?? "Failed to create entry");
                }

                setNotes((prev) => [data as DiaryNote, ...prev]);
                return true;
            } catch (err) {
                setNotesError(
                    err instanceof Error
                        ? err.message
                        : "Failed to create entry"
                );
                return false;
            } finally {
                setIsMutating(false);
            }
        },
        [user]
    );

    const deleteNote = useCallback(
        async (id: string): Promise<void> => {
            if (!user) {
                return;
            }

            setIsMutating(true);
            setNotesError(null);

            try {
                const { error } = await supabase
                    .from("notes")
                    .delete()
                    .eq("id", id)
                    .eq("user_id", user.id);

                if (error) {
                    throw new Error(error.message);
                }

                setNotes((prev) => prev.filter((note) => note.id !== id));
            } catch (err) {
                setNotesError(
                    err instanceof Error
                        ? err.message
                        : "Failed to delete entry"
                );
            } finally {
                setIsMutating(false);
            }
        },
        [user]
    );

    return (
        <NotesContext.Provider
            value={{
                notes,
                isLoading,
                isMutating,
                notesError,
                refreshNotes,
                createNote,
                deleteNote,
            }}
        >
            {children}
        </NotesContext.Provider>
    );
}
