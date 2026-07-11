import { useQuery } from '@tanstack/react-query'
import { fetchActivities } from '../services/activities'

export function useActivities() {
  return useQuery({
    queryKey: ['activities'],
    queryFn: fetchActivities,
  })
}
