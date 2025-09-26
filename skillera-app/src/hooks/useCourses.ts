import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient, type Course, type CourseFilters } from '../lib/api';
import { queryKeys } from '../lib/query-client';

// Hook for fetching courses with filters
export function useCourses(filters?: CourseFilters) {
  return useQuery({
    queryKey: queryKeys.courses.list(filters),
    queryFn: () => apiClient.getCourses(filters),
    select: (response) => response.items, // Extract items from API response
  });
}

// Hook for fetching a single course
export function useCourse(id: string) {
  return useQuery({
    queryKey: queryKeys.courses.detail(id),
    queryFn: () => apiClient.getCourse(id),
    enabled: !!id, // Only run query if id exists
  });
}

// Hook for creating a new course
export function useCreateCourse() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (course: Omit<Course, 'id'>) =>
      apiClient.createCourse(course),
    onSuccess: () => {
      // Invalidate and refetch courses list
      queryClient.invalidateQueries({ queryKey: queryKeys.courses.lists() });
    },
  });
}

// Hook for updating a course
export function useUpdateCourse() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, course }: { id: string; course: Partial<Course> }) =>
      apiClient.updateCourse(id, course),
    onSuccess: (data, variables) => {
      // Update the specific course in cache
      queryClient.setQueryData(
        queryKeys.courses.detail(variables.id),
        data
      );
      // Invalidate courses list to ensure consistency
      queryClient.invalidateQueries({ queryKey: queryKeys.courses.lists() });
    },
  });
}

// Hook for deleting a course
export function useDeleteCourse() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => apiClient.deleteCourse(id),
    onSuccess: (_, id) => {
      // Remove the course from cache
      queryClient.removeQueries({ queryKey: queryKeys.courses.detail(id) });
      // Invalidate courses list
      queryClient.invalidateQueries({ queryKey: queryKeys.courses.lists() });
    },
  });
}

// Hook for prefetching course data
export function usePrefetchCourse() {
  const queryClient = useQueryClient();

  return (id: string) => {
    queryClient.prefetchQuery({
      queryKey: queryKeys.courses.detail(id),
      queryFn: () => apiClient.getCourse(id),
    });
  };
}
