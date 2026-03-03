import { useEffect, useState } from "react";
import { useAuth } from "./useAuth";

type Chat = {
  id: string;
  updated_at?: string | null;
  status?: "waiting" | "active" | string;
};

export const usePatientChats = () => {
  const { user } = useAuth();
  const [chats, setChats] = useState<Chat[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setChats([]);
      setLoading(false);
      return;
    }

    setChats([]);
    setLoading(false);
  }, [user]);

  return { chats, loading };
};