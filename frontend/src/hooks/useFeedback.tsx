import { useAuth } from "./useAuth";
import { toast } from "sonner";

export const useFeedback = () => {
  const { user } = useAuth();

  const submitFeedback = async (
    _chatId: string,
    _rating: number,
    _comment?: string
  ): Promise<boolean> => {
    if (!user) {
      toast.error("Você precisa estar logado para enviar feedback");
      return false;
    }

    // ✅ Por enquanto sem supabase/sem backend implementado
    toast.info("Feedback ainda não está ativo (backend em construção).");
    return true;
  };

  return { submitFeedback };
};