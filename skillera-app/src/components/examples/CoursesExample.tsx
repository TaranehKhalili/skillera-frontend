import React, { useState } from 'react';
import { useCourses, useCreateCourse, useDeleteCourse } from '../../hooks/useCourses';
import { type CourseFilters } from '../../lib/api';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';

export function CoursesExample() {
  const [filters, setFilters] = useState<CourseFilters>({});
  const [searchTerm, setSearchTerm] = useState('');

  // Fetch courses with filters
  const { data: courses, isLoading, error, refetch } = useCourses(filters);
  
  // Mutations
  const createCourseMutation = useCreateCourse();
  const deleteCourseMutation = useDeleteCourse();

  const handleSearch = () => {
    setFilters(prev => ({ ...prev, search: searchTerm }));
  };

  const handleCreateCourse = () => {
    createCourseMutation.mutate({
      title: 'New Course',
      description: 'A sample course',
      instructor: 'John Doe',
      duration: 120,
      level: 'beginner',
      price: 99.99,
      rating: 4.5,
      studentsCount: 0,
    });
  };

  const handleDeleteCourse = (id: string) => {
    deleteCourseMutation.mutate(id);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p>Loading courses...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-center">
          <p className="text-destructive mb-4">Error loading courses: {error.message}</p>
          <Button onClick={() => refetch()}>Retry</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Courses</h1>
        <Button 
          onClick={handleCreateCourse}
          disabled={createCourseMutation.isPending}
        >
          {createCourseMutation.isPending ? 'Creating...' : 'Create Course'}
        </Button>
      </div>

      {/* Search and Filters */}
      <div className="flex gap-4 items-center">
        <Input
          placeholder="Search courses..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-sm"
        />
        <Button onClick={handleSearch}>Search</Button>
        <Button 
          variant="outline" 
          onClick={() => {
            setFilters({});
            setSearchTerm('');
          }}
        >
          Clear Filters
        </Button>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses?.map((course) => (
          <Card key={course.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="line-clamp-2">{course.title}</CardTitle>
              <CardDescription className="line-clamp-3">
                {course.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <Badge variant="outline">{course.level}</Badge>
                <span className="text-sm text-muted-foreground">
                  {course.duration} min
                </span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="font-semibold">${course.price}</span>
                <div className="flex items-center gap-1">
                  <span className="text-sm">⭐ {course.rating}</span>
                  <span className="text-sm text-muted-foreground">
                    ({course.studentsCount} students)
                  </span>
                </div>
              </div>
              
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="flex-1"
                >
                  View Details
                </Button>
                <Button 
                  variant="destructive" 
                  size="sm"
                  onClick={() => handleDeleteCourse(course.id)}
                  disabled={deleteCourseMutation.isPending}
                >
                  Delete
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {courses?.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground text-lg">No courses found</p>
          <p className="text-sm text-muted-foreground mt-2">
            Try adjusting your search criteria or create a new course.
          </p>
        </div>
      )}
    </div>
  );
}
