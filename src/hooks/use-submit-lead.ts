import { useMutation } from '@tanstack/react-query'
import { submitLead } from '@/lib/leads'

export function useSubmitLead() {
  return useMutation({ mutationFn: submitLead })
}
