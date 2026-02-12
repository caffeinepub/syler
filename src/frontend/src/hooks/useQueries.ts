import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Message } from '../backend';

export function useGetConversationHistory() {
  const { actor, isFetching } = useActor();

  return useQuery<Message[]>({
    queryKey: ['conversation-history'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getConversationHistory();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useRecordMessage() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      sender,
      content,
      timestamp,
    }: {
      sender: string;
      content: string;
      timestamp: bigint;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.recordMessage(sender, content, timestamp);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['conversation-history'] });
    },
  });
}

