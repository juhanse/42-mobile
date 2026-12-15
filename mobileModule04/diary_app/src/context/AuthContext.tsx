import {
    createContext,
    ReactNode,
    useCallback,
    useEffect,
    useState,
} from "react";
import { Platform } from "react-native";
import { Session, User } from "@supabase/supabase-js";
import * as AuthSession from "expo-auth-session";
import * as WebBrowser from "expo-web-browser";
import { supabase } from "../utils/supabase";
import { OAuthProviderType } from "../types/diary";

WebBrowser.maybeCompleteAuthSession();

export interface AuthContextValue {
    session: Session | null;
    user: User | null;
    isInitializing: boolean;
    isAuthenticating: boolean;
    authError: string | null;
    signInWithProvider: (provider: OAuthProviderType) => Promise<void>;
    signOut: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | undefined>(
    undefined
);

interface AuthProviderProps {
    children: ReactNode;
}

function extractParamsFromUrl(url: string): Record<string, string> {
    const params: Record<string, string> = {};
    const [, afterQuestion = ""] = url.split("?");
    const [queryPart, hashFromQuery = ""] = afterQuestion.split("#");
    const [, hashFromRoot = ""] = afterQuestion ? ["", ""] : url.split("#");
    const combined = [queryPart, hashFromQuery, hashFromRoot]
        .filter(Boolean)
        .join("&");

    for (const pair of combined.split("&")) {
        if (!pair) {
            continue;
        }
        const [rawKey, rawValue = ""] = pair.split("=");
        if (rawKey) {
            params[decodeURIComponent(rawKey)] = decodeURIComponent(rawValue);
        }
    }
    return params;
}

export function AuthProvider({ children }: AuthProviderProps) {
    const [session, setSession] = useState<Session | null>(null);
    const [isInitializing, setIsInitializing] = useState<boolean>(true);
    const [isAuthenticating, setIsAuthenticating] = useState<boolean>(false);
    const [authError, setAuthError] = useState<string | null>(null);

    const completeAuthFromUrl = useCallback(
        async (url: string): Promise<void> => {
            const params = extractParamsFromUrl(url);

            if (params.error_description || params.error) {
                throw new Error(params.error_description ?? params.error);
            }

            if (params.code) {
                const { error } = await supabase.auth.exchangeCodeForSession(
                    params.code
                );
                if (error) {
                    throw new Error(error.message);
                }
                return;
            }

            if (params.access_token && params.refresh_token) {
                const { error } = await supabase.auth.setSession({
                    access_token: params.access_token,
                    refresh_token: params.refresh_token,
                });
                if (error) {
                    throw new Error(error.message);
                }
            }
        },
        []
    );

    useEffect(() => {
        let active = true;

        const initAuth = async (): Promise<void> => {
            try {
                if (Platform.OS === "web" && typeof window !== "undefined") {
                    await completeAuthFromUrl(window.location.href);
                }
                const { data } = await supabase.auth.getSession();
                if (active) {
                    setSession(data.session ?? null);
                }
            } catch (err) {
                if (active) {
                    setAuthError(
                        err instanceof Error
                            ? err.message
                            : "Authentication failed"
                    );
                }
            } finally {
                if (active) {
                    setIsInitializing(false);
                }
            }
        };

        void initAuth();

        const { data: listener } = supabase.auth.onAuthStateChange(
            (_event, nextSession) => {
                if (active) {
                    setSession(nextSession);
                }
            }
        );

        return () => {
            active = false;
            listener.subscription.unsubscribe();
        };
    }, [completeAuthFromUrl]);

    const signInWithProvider = useCallback(
        async (provider: OAuthProviderType): Promise<void> => {
            setIsAuthenticating(true);
            setAuthError(null);

            try {
                const redirectTo =
                    Platform.OS === "web" && typeof window !== "undefined"
                        ? window.location.origin
                        : AuthSession.makeRedirectUri();

                const { data, error } = await supabase.auth.signInWithOAuth({
                    provider,
                    options: {
                        redirectTo,
                        skipBrowserRedirect: Platform.OS !== "web",
                    },
                });

                if (error || !data?.url) {
                    throw new Error(error?.message ?? "Unable to start OAuth");
                }

                if (Platform.OS === "web") {
                    return;
                }

                const result = await WebBrowser.openAuthSessionAsync(
                    data.url,
                    redirectTo
                );

                if (result.type !== "success" || !result.url) {
                    return;
                }

                await completeAuthFromUrl(result.url);
            } catch (err) {
                setAuthError(
                    err instanceof Error
                        ? err.message
                        : "Authentication failed"
                );
            } finally {
                setIsAuthenticating(false);
            }
        },
        [completeAuthFromUrl]
    );

    const signOut = useCallback(async (): Promise<void> => {
        setAuthError(null);
        const { error } = await supabase.auth.signOut();
        if (error) {
            setAuthError(error.message);
        }
    }, []);

    return (
        <AuthContext.Provider
            value={{
                session,
                user: session?.user ?? null,
                isInitializing,
                isAuthenticating,
                authError,
                signInWithProvider,
                signOut,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}
