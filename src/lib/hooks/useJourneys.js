import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getJourneys, startJourney } from '../api/journeys';

/**
 * TanStack Query hooks for journeys
 */

export const useJourneys = (status) => {
  return useQuery({
    queryKey: ['journeys', status],
    queryFn: () => getJourneys(status),
    enabled: !!status,
    refetchOnWindowFocus: false, // Disable auto-refetch on focus to prevent multiple calls
    refetchOnMount: true,
    refetchInterval: false, // Disable auto-refresh interval to prevent unnecessary calls
    staleTime: 60000, // Consider data fresh for 1 minute
    cacheTime: 30, // Keep in cache for 5 minutes
    retry: 1, // Reduce retry attempts
    retryDelay: 2000, // Fixed 2 second delay
  });
};

export const useUpcomingJourneys = () => useJourneys('upcoming');
export const useOngoingJourneys = () => useJourneys('ongoing');
export const useCompletedJourneys = () => useJourneys('completed');

/**
 * Mutation hook for starting a journey
 */
export const useStartJourney = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: startJourney,
    onSuccess: () => {
      console.log('🎉 Journey started successfully, invalidating queries...');
      
      // Invalidate all journey queries to refetch fresh data
      queryClient.invalidateQueries({ queryKey: ['journeys'] });
      
      // Specifically refetch upcoming and ongoing to see the status change
      queryClient.invalidateQueries({ queryKey: ['journeys', 'upcoming'] });
      queryClient.invalidateQueries({ queryKey: ['journeys', 'ongoing'] });
    },
    onError: (error) => {
      console.error('💥 Failed to start journey:', error);
    },
  });
};