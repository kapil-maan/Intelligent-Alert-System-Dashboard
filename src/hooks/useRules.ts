import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ruleService } from '@/services/ruleService';
import { EscalationRule } from '@/types';
import toast from 'react-hot-toast';

export function useRules() {
  return useQuery({
    queryKey: ['rules'],
    queryFn: ruleService.getRules,
  });
}

export function useUpdateRule() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<EscalationRule> }) =>
      ruleService.updateRule(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['rules'] });
      toast.success('Rule updated successfully');
    },
    onError: () => {
      toast.error('Failed to update rule. Please try again.');
    },
  });
}

export function useToggleRule() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ruleService.toggleRule,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['rules'] });
      toast.success('Rule toggled successfully');
    },
    onError: () => {
      toast.error('Failed to toggle rule.');
    },
  });
}