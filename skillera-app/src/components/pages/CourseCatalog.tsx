import { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Checkbox } from '../ui/checkbox';
import { 
  Search, 
  Filter, 
  Star, 
  Clock, 
  Users, 
  BookOpen,
  SlidersHorizontal,
  Grid,
  List
} from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface CourseCatalogProps {
  onNavigate: (page: string, courseId?: string) => void;
}

export function CourseCatalog({ onNavigate }: CourseCatalogProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [sortBy, setSortBy] = useState('popular');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);

  const categories = [
    'Programming & Tech',
    'Mathematics & Science',
    'Arts & Design',
    'Business & Professional',
    'Language Learning',
    'Personal Development'
  ];

  const levels = ['Beginner', 'Intermediate', 'Advanced'];

  const courses = [
    {
      id: '1',
      title: 'Introduction to Python Programming',
      instructor: 'Dr. Sarah Chen',
      instructorAvatar: 'SC',
      category: 'Programming & Tech',
      level: 'Beginner',
      rating: 4.8,
      students: 12500,
      duration: '8 weeks',
      price: 49,
      originalPrice: 99,
      image: 'https://images.unsplash.com/photo-1584949091598-c31daaaa4aa9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9ncmFtbWluZyUyMGNvbXB1dGVyJTIwc2NpZW5jZXxlbnwxfHx8fDE3NTczOTg3ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Learn Python from scratch with hands-on projects and real-world applications.',
      tags: ['Python', 'Programming', 'Beginner-Friendly'],
      bestseller: true
    },
    {
      id: '2',
      title: 'Advanced Calculus for High School',
      instructor: 'Prof. Michael Johnson',
      instructorAvatar: 'MJ',
      category: 'Mathematics & Science',
      level: 'Advanced',
      rating: 4.9,
      students: 8750,
      duration: '12 weeks',
      price: 79,
      originalPrice: 129,
      image: 'https://images.unsplash.com/photo-1750776418412-1548a2b3f4b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXRoZW1hdGljcyUyMHNjaWVuY2UlMjBlZHVjYXRpb258ZW58MXx8fHwxNzU3NDA4NjgwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Master advanced calculus concepts with step-by-step explanations and practice.',
      tags: ['Calculus', 'Mathematics', 'AP Prep'],
      bestseller: false
    },
    {
      id: '3',
      title: 'Digital Art and Design Fundamentals',
      instructor: 'Emma Rodriguez',
      instructorAvatar: 'ER',
      category: 'Arts & Design',
      level: 'Beginner',
      rating: 4.7,
      students: 15200,
      duration: '10 weeks',
      price: 59,
      originalPrice: 119,
      image: 'https://images.unsplash.com/photo-1611086615542-635f48ae4656?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnQlMjBkZXNpZ24lMjBjcmVhdGl2ZXxlbnwxfHx8fDE3NTczOTE0NTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Create stunning digital artwork using industry-standard tools and techniques.',
      tags: ['Digital Art', 'Design', 'Creative'],
      bestseller: true
    },
    {
      id: '4',
      title: 'Business Communication Skills',
      instructor: 'David Wilson',
      instructorAvatar: 'DW',
      category: 'Business & Professional',
      level: 'Intermediate',
      rating: 4.6,
      students: 9800,
      duration: '6 weeks',
      price: 39,
      originalPrice: 89,
      image: 'https://images.unsplash.com/photo-1574966390692-5140d4310743?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGVkdWNhdGlvbiUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NTc0MDg2ODF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Develop essential communication skills for academic and professional success.',
      tags: ['Communication', 'Business', 'Professional Skills'],
      bestseller: false
    },
    {
      id: '5',
      title: 'Web Development Bootcamp',
      instructor: 'Alex Kim',
      instructorAvatar: 'AK',
      category: 'Programming & Tech',
      level: 'Intermediate',
      rating: 4.9,
      students: 22000,
      duration: '16 weeks',
      price: 149,
      originalPrice: 299,
      image: 'https://images.unsplash.com/photo-1584949091598-c31daaaa4aa9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9ncmFtbWluZyUyMGNvbXB1dGVyJTIwc2NpZW5jZXxlbnwxfHx8fDE3NTczOTg3ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Become a full-stack web developer with hands-on projects and portfolio building.',
      tags: ['Web Development', 'HTML', 'CSS', 'JavaScript'],
      bestseller: true
    },
    {
      id: '6',
      title: 'Introduction to Chemistry',
      instructor: 'Dr. Lisa Park',
      instructorAvatar: 'LP',
      category: 'Mathematics & Science',
      level: 'Beginner',
      rating: 4.8,
      students: 11200,
      duration: '14 weeks',
      price: 69,
      originalPrice: 139,
      image: 'https://images.unsplash.com/photo-1750776418412-1548a2b3f4b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXRoZW1hdGljcyUyMHNjaWVuY2UlMjBlZHVjYXRpb258ZW58MXx8fHwxNzU3NDA4NjgwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Explore the fascinating world of chemistry with interactive experiments.',
      tags: ['Chemistry', 'Science', 'Laboratory'],
      bestseller: false
    }
  ];

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.instructor.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory;
    const matchesLevel = selectedLevel === 'all' || course.level === selectedLevel;
    
    return matchesSearch && matchesCategory && matchesLevel;
  });

  const sortedCourses = [...filteredCourses].sort((a, b) => {
    switch (sortBy) {
      case 'popular':
        return b.students - a.students;
      case 'rating':
        return b.rating - a.rating;
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'newest':
        return 0; // Would sort by date in real app
      default:
        return 0;
    }
  });

  const CourseCard = ({ course }: { course: typeof courses[0] }) => (
    <Card 
      className="group cursor-pointer hover:shadow-lg transition-all hover:-translate-y-1"
      onClick={() => onNavigate('course-detail', course.id)}
    >
      <div className="relative">
        <ImageWithFallback
          src={course.image}
          alt={course.title}
          className="w-full h-48 object-cover rounded-t-lg"
        />
        {course.bestseller && (
          <Badge className="absolute top-2 left-2 bg-orange-500">
            Bestseller
          </Badge>
        )}
        <div className="absolute top-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-sm">
          {course.duration}
        </div>
      </div>
      <CardContent className="p-4 space-y-3">
        <div className="flex items-start justify-between">
          <Badge variant="secondary" className="text-xs">
            {course.category}
          </Badge>
          <Badge variant="outline" className="text-xs">
            {course.level}
          </Badge>
        </div>
        <h3 className="line-clamp-2 group-hover:text-primary transition-colors">
          {course.title}
        </h3>
        <div className="flex items-center space-x-2">
          <Avatar className="h-6 w-6">
            <AvatarFallback className="text-xs">{course.instructorAvatar}</AvatarFallback>
          </Avatar>
          <span className="text-sm text-muted-foreground">{course.instructor}</span>
        </div>
        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
          <div className="flex items-center space-x-1">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span>{course.rating}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Users className="h-4 w-4" />
            <span>{course.students.toLocaleString()}</span>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          {course.tags.map((tag, index) => (
            <Badge key={index} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-lg">${course.price}</span>
            <span className="text-sm text-muted-foreground line-through">
              ${course.originalPrice}
            </span>
          </div>
          <Button size="sm">Enroll Now</Button>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-muted/30 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4">
            <h1 className="text-4xl">Course Catalog</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover our comprehensive collection of courses designed to help you learn and grow
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <div className="space-y-6 mb-8">
          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search courses, instructors, or topics..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 h-12"
            />
          </div>

          {/* Filter Controls */}
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="flex flex-wrap gap-4 items-center">
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden"
              >
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </Button>
              
              <div className="hidden lg:flex gap-4 items-center">
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={selectedLevel} onValueChange={setSelectedLevel}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Levels</SelectItem>
                    {levels.map((level) => (
                      <SelectItem key={level} value={level}>
                        {level}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex gap-4 items-center">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="popular">Most Popular</SelectItem>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="newest">Newest</SelectItem>
                </SelectContent>
              </Select>

              <div className="flex border rounded-lg">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Mobile Filters */}
          {showFilters && (
            <div className="lg:hidden space-y-4 p-4 border rounded-lg bg-muted/20">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedLevel} onValueChange={setSelectedLevel}>
                <SelectTrigger>
                  <SelectValue placeholder="Level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Levels</SelectItem>
                  {levels.map((level) => (
                    <SelectItem key={level} value={level}>
                      {level}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-muted-foreground">
            Showing {sortedCourses.length} of {courses.length} courses
          </p>
        </div>

        {/* Course Grid/List */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sortedCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {sortedCourses.map((course) => (
              <Card 
                key={course.id}
                className="hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => onNavigate('course-detail', course.id)}
              >
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row gap-6">
                    <ImageWithFallback
                      src={course.image}
                      alt={course.title}
                      className="w-full md:w-48 h-32 object-cover rounded-lg"
                    />
                    <div className="flex-1 space-y-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-xl mb-2">{course.title}</h3>
                          <p className="text-muted-foreground mb-2">{course.description}</p>
                          <div className="flex items-center space-x-2 mb-2">
                            <Avatar className="h-6 w-6">
                              <AvatarFallback className="text-xs">{course.instructorAvatar}</AvatarFallback>
                            </Avatar>
                            <span className="text-sm text-muted-foreground">{course.instructor}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl mb-1">${course.price}</div>
                          <div className="text-sm text-muted-foreground line-through">
                            ${course.originalPrice}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <div className="flex items-center space-x-1">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span>{course.rating}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Users className="h-4 w-4" />
                            <span>{course.students.toLocaleString()}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>{course.duration}</span>
                          </div>
                        </div>
                        <Button>Enroll Now</Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* No Results */}
        {sortedCourses.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl mb-2">No courses found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your search terms or filters
            </p>
            <Button onClick={() => {
              setSearchTerm('');
              setSelectedCategory('all');
              setSelectedLevel('all');
            }}>
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}