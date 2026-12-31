import type { User } from "@supabase/supabase-js";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  getUser,
  listenToAuthChanges,
  signOut as signOutService,
} from "../../../features/auth/services/auth.service";
import { getErrorMessage } from "../../../lib/supabase/supabaseErrors";
import AuthContext from "./AuthContext";

interface AuthProviderProps {
  children: React.ReactNode;
}

function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [isInitializing, setIsinitializing] = useState<boolean>(true);

  useEffect(() => {
    (async () => {
      try {
        const { data, error } = await getUser();
        if (error) throw error;
        setUser(data.user);
      } catch (error) {
        setUser(null);
        toast.error(getErrorMessage(error as Error));
      } finally {
        setIsinitializing(false);
      }
    })();

    const unsubscribe = listenToAuthChanges((user) => setUser(user));
    return () => unsubscribe();
  }, []);

  const signOut = async () => {
    const { error } = await signOutService();
    if (error) throw error;
  };

  return (
    <AuthContext.Provider value={{ user, isInitializing, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
