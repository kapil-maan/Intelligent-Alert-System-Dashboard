import { EscalationRule } from '@/types';

const BASE_URL = '/api';

export const ruleService = {
  async getRules(): Promise<EscalationRule[]> {
    const response = await fetch(`${BASE_URL}/rules`);
    if (!response.ok) throw new Error('Failed to fetch rules');
    return response.json();
  },

  async updateRule(id: string, data: Partial<EscalationRule>): Promise<EscalationRule> {
    const response = await fetch(`${BASE_URL}/rules/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to update rule');
    return response.json();
  },

  async toggleRule(id: string): Promise<EscalationRule> {
    const response = await fetch(`${BASE_URL}/rules/${id}/toggle`, {
      method: 'PATCH',
    });
    if (!response.ok) throw new Error('Failed to toggle rule');
    return response.json();
  },
};