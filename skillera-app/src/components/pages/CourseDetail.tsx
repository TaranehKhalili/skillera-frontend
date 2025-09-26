import { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';
import { 
  Star, 
  Clock, 
  Users, 
  Award, 
  Play, 
  Download, 
  BookOpen, 
  MessageCircle,
  Globe,
  Smartphone,
  Monitor,
  CheckCircle,
  Calendar,
} from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface CourseDetailProps {
  courseId?: string;
  onNavigate: (page: string, courseId?: string) => void;
}

export function CourseDetail({ courseId, onNavigate }: CourseDetailProps) {
  const [selectedTab, setSelectedTab] = useState('overview');

  // Mock course data - in real app this would be fetched based on courseId
  const course = {
    id: courseId || '1',
    title: 'Introduction to Python Programming',
    subtitle: 'Learn Python from scratch with hands-on projects and real-world applications',
    instructor: {
      name: 'Dr. Sarah Chen',
      avatar: 'SC',
      title: 'Senior Software Engineer & Educator',
      bio: 'Dr. Sarah Chen has over 10 years of experience in software development and has taught programming to over 50,000 students worldwide.',
      rating: 4.9,
      students: 45000,
      courses: 12
    },
    category: 'Programming & Tech',
    level: 'Beginner',
    rating: 4.8,
    reviewCount: 2847,
    students: 12500,
    duration: '8 weeks',
    totalTime: '24 hours',
    language: 'English',
    price: 49,
    originalPrice: 99,
    image: 'https://images.unsplash.com/photo-1584949091598-c31daaaa4aa9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9ncmFtbWluZyUyMGNvbXB1dGVyJTIwc2NpZW5jZXxlbnwxfHx8fDE3NTczOTg3ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    tags: ['Python', 'Programming', 'Beginner-Friendly', 'Hands-on'],
    bestseller: true,
    lastUpdated: 'December 2024',
    description: `This comprehensive Python course is designed for complete beginners who want to learn programming from the ground up. You'll start with the basics and gradually build up to creating real-world applications.

Throughout this course, you'll learn:
• Python syntax and fundamentals
• Data structures and algorithms
• Object-oriented programming
• Web scraping and APIs
• Data analysis with pandas
• Building GUI applications
• Best practices and debugging techniques

By the end of this course, you'll have the confidence to tackle your own Python projects and continue your programming journey.`,
    features: [
      '24 hours of on-demand video',
      '150+ coding exercises',
      '12 hands-on projects',
      'Lifetime access',
      'Certificate of completion',
      'Mobile and desktop access',
      'Discussion forum access'
    ],
    requirements: [
      'No programming experience required',
      'A computer with internet access',
      'Willingness to learn and practice'
    ]
  };

  const syllabus = [
    {
      title: 'Getting Started with Python',
      lectures: 8,
      duration: '2 hours',
      lessons: [
        { title: 'Course Introduction', duration: '5:30', type: 'video', preview: true },
        { title: 'Installing Python', duration: '12:45', type: 'video', preview: false },
        { title: 'Your First Python Program', duration: '8:20', type: 'video', preview: true },
        { title: 'Python Syntax Basics', duration: '15:30', type: 'video', preview: false },
        { title: 'Variables and Data Types', duration: '18:45', type: 'video', preview: false },
        { title: 'Practice Exercise 1', duration: '30:00', type: 'exercise', preview: false },
        { title: 'Common Mistakes to Avoid', duration: '10:15', type: 'video', preview: false },
        { title: 'Section Quiz', duration: '15:00', type: 'quiz', preview: false }
      ]
    },
    {
      title: 'Control Structures',
      lectures: 12,
      duration: '3.5 hours',
      lessons: [
        { title: 'Conditional Statements', duration: '20:30', type: 'video', preview: false },
        { title: 'Loops in Python', duration: '25:45', type: 'video', preview: false },
        { title: 'Nested Loops', duration: '18:20', type: 'video', preview: false },
        { title: 'Break and Continue', duration: '12:30', type: 'video', preview: false }
      ]
    },
    {
      title: 'Functions and Modules',
      lectures: 10,
      duration: '3 hours',
      lessons: [
        { title: 'Defining Functions', duration: '22:15', type: 'video', preview: false },
        { title: 'Function Parameters', duration: '18:45', type: 'video', preview: false },
        { title: 'Return Values', duration: '15:30', type: 'video', preview: false },
        { title: 'Lambda Functions', duration: '12:20', type: 'video', preview: false }
      ]
    },
    {
      title: 'Data Structures',
      lectures: 15,
      duration: '4 hours',
      lessons: [
        { title: 'Lists and Tuples', duration: '25:30', type: 'video', preview: false },
        { title: 'Dictionaries', duration: '20:45', type: 'video', preview: false },
        { title: 'Sets', duration: '15:20', type: 'video', preview: false },
        { title: 'List Comprehensions', duration: '18:30', type: 'video', preview: false }
      ]
    }
  ];

  const reviews = [
    {
      id: 1,
      author: 'Alex Thompson',
      avatar: 'AT',
      rating: 5,
      date: '2 weeks ago',
      content: 'Excellent course! Dr. Chen explains complex concepts in a very clear and understandable way. The hands-on projects really helped me grasp the concepts.',
      helpful: 23
    },
    {
      id: 2,
      author: 'Maria Santos',
      avatar: 'MS',
      rating: 5,
      date: '1 month ago',
      content: 'As a complete beginner, I was worried about learning programming. This course made it so approachable and fun. Highly recommended!',
      helpful: 18
    },
    {
      id: 3,
      author: 'Jamie Lee',
      avatar: 'JL',
      rating: 4,
      date: '3 weeks ago',
      content: 'Great content and structure. The exercises are challenging but not overwhelming. Would love to see more advanced topics covered.',
      helpful: 12
    }
  ];

  const faq = [
    {
      question: 'Is this course suitable for complete beginners?',
      answer: 'Absolutely! This course is designed specifically for people with no programming experience. We start from the very basics and build up gradually.'
    },
    {
      question: 'How long do I have access to the course?',
      answer: 'You have lifetime access to the course content. You can learn at your own pace and revisit the material whenever you want.'
    },
    {
      question: 'Will I get a certificate?',
      answer: 'Yes, you will receive a certificate of completion after finishing all the course modules and assignments.'
    },
    {
      question: 'What if I get stuck or have questions?',
      answer: 'You can ask questions in the course discussion forum where instructors and fellow students help each other out.'
    },
    {
      question: 'Can I access this course on mobile?',
      answer: 'Yes, the course is fully accessible on mobile devices, tablets, and desktop computers.'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Course Header */}
      <div className="bg-primary text-primary-foreground py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Badge variant="secondary">{course.category}</Badge>
                  {course.bestseller && (
                    <Badge className="bg-orange-500">Bestseller</Badge>
                  )}
                  <Badge variant="outline" className="border-primary-foreground text-primary-foreground">
                    {course.level}
                  </Badge>
                </div>
                <h1 className="text-3xl md:text-4xl">{course.title}</h1>
                <p className="text-xl opacity-90">{course.subtitle}</p>
                <div className="flex flex-wrap items-center gap-4 text-sm opacity-90">
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span>{course.rating}</span>
                    <span>({course.reviewCount.toLocaleString()} reviews)</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users className="h-4 w-4" />
                    <span>{course.students.toLocaleString()} students</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>{course.totalTime} total</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>Updated {course.lastUpdated}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Avatar>
                    <AvatarFallback>{course.instructor.avatar}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div>Created by {course.instructor.name}</div>
                    <div className="text-sm opacity-75">{course.instructor.title}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Course Preview Card */}
            <div className="lg:sticky lg:top-24 h-fit">
              <Card>
                <div className="relative">
                  <ImageWithFallback
                    src={course.image}
                    alt={course.title}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  <Button
                    size="sm"
                    className="absolute inset-0 m-auto w-16 h-16 rounded-full"
                    onClick={() => onNavigate('lesson-player')}
                  >
                    <Play className="h-6 w-6" />
                  </Button>
                </div>
                <CardContent className="p-6 space-y-4">
                  <div className="text-center">
                    <div className="text-3xl">${course.price}</div>
                    <div className="text-sm text-muted-foreground line-through">
                      ${course.originalPrice}
                    </div>
                    <div className="text-sm text-green-600">50% off</div>
                  </div>
                  <Button className="w-full" size="lg">
                    Enroll Now
                  </Button>
                  <Button variant="outline" className="w-full">
                    Add to Wishlist
                  </Button>
                  <div className="text-center text-sm text-muted-foreground">
                    30-day money-back guarantee
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Course Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="syllabus">Syllabus</TabsTrigger>
                <TabsTrigger value="instructor">Instructor</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
                <TabsTrigger value="faq">FAQ</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>About this course</CardTitle>
                  </CardHeader>
                  <CardContent className="prose max-w-none">
                    <div className="whitespace-pre-line">{course.description}</div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>What you'll learn</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {course.features.map((feature) => (
                        <div key={feature} className="flex items-center space-x-2">   
                          <CheckCircle className="h-4 w-4 text-green-600" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Requirements</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {course.requirements.map((requirement) => (
                        <li key={requirement} className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-muted-foreground rounded-full" />
                          <span>{requirement}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Tags</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {course.tags.map((tag, index) => (
                        <Badge key={`tag-${index}-${tag}`} variant="outline">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="syllabus" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Course Curriculum</CardTitle>
                    <p className="text-muted-foreground">
                      {syllabus.reduce((acc, section) => acc + section.lectures, 0)} lectures • {course.totalTime} total length
                    </p>
                  </CardHeader>
                  <CardContent>
                    <Accordion type="multiple" className="w-full">
                      {syllabus.map((section) => (
                        <AccordionItem key={section.title} value={`section-${section.title}`}>
                          <AccordionTrigger>
                            <div className="flex items-center justify-between w-full mr-4">
                              <span>{section.title}</span>
                              <span className="text-sm text-muted-foreground">
                                {section.lectures} lectures • {section.duration}
                              </span>
                            </div>
                          </AccordionTrigger>
                          <AccordionContent>
                            <div className="space-y-2 pl-4">
                              {section.lessons.map((lesson) => (
                                <div key={lesson.title} className="flex items-center justify-between py-2 border-b last:border-b-0">
                                  <div className="flex items-center space-x-3">
                                    {lesson.type === 'video' && <Play className="h-4 w-4 text-muted-foreground" />}
                                    {lesson.type === 'exercise' && <BookOpen className="h-4 w-4 text-muted-foreground" />}
                                    {lesson.type === 'quiz' && <Award className="h-4 w-4 text-muted-foreground" />}
                                    <span>{lesson.title}</span>
                                    {lesson.preview && (
                                      <Badge variant="outline" className="text-xs">
                                        Preview
                                      </Badge>
                                    )}
                                  </div>
                                  <span className="text-sm text-muted-foreground">
                                    {lesson.duration}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="instructor" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Meet your instructor</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <Avatar className="h-16 w-16">
                        <AvatarFallback className="text-xl">{course.instructor.avatar}</AvatarFallback>
                      </Avatar>
                      <div className="space-y-2">
                        <h3 className="text-xl">{course.instructor.name}</h3>
                        <p className="text-muted-foreground">{course.instructor.title}</p>
                        <div className="flex items-center space-x-4 text-sm">
                          <div className="flex items-center space-x-1">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span>{course.instructor.rating} rating</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Users className="h-4 w-4" />
                            <span>{course.instructor.students.toLocaleString()} students</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <BookOpen className="h-4 w-4" />
                            <span>{course.instructor.courses} courses</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      {course.instructor.bio}
                    </p>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="reviews" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Student Reviews</CardTitle>
                    <div className="flex items-center space-x-4">
                      <div className="text-3xl">{course.rating}</div>
                      <div>
                        <div className="flex items-center space-x-1">
                          {[...Array(5)].map((_, i) => (
                            <Star key={`star-${i}-${course.rating}`} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {course.reviewCount.toLocaleString()} reviews
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {reviews.map((review) => (
                      <div key={review.id} className="space-y-3 pb-6 border-b last:border-b-0">
                        <div className="flex items-start space-x-3">
                          <Avatar>
                            <AvatarFallback>{review.avatar}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1 space-y-2">
                            <div className="flex items-center justify-between">
                              <div>
                                <div>{review.author}</div>
                                <div className="text-sm text-muted-foreground">{review.date}</div>
                              </div>
                              <div className="flex items-center space-x-1">
                                {[...Array(review.rating)].map((_, i) => (
                                  <Star key={`star-${i}-${review.rating}`} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                ))}
                              </div>
                            </div>
                            <p className="text-muted-foreground leading-relaxed">
                              {review.content}
                            </p>
                            <div className="text-sm text-muted-foreground">
                              {review.helpful} people found this helpful
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="faq" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Frequently Asked Questions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Accordion type="single" collapsible className="w-full">
                      {faq.map((item, index) => (
                        <AccordionItem key={item.question} value={`faq-${index}`}>
                          <AccordionTrigger>{item.question}</AccordionTrigger>
                          <AccordionContent>
                            {item.answer}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Course includes</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Monitor className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{course.totalTime} on-demand video</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Download className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">Downloadable resources</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Smartphone className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">Access on mobile and TV</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Award className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">Certificate of completion</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MessageCircle className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">Discussion forum access</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Globe className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">Lifetime access</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Course Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Students</span>
                  <span className="text-sm">{course.students.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Language</span>
                  <span className="text-sm">{course.language}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Level</span>
                  <span className="text-sm">{course.level}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Duration</span>
                  <span className="text-sm">{course.duration}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Last updated</span>
                  <span className="text-sm">{course.lastUpdated}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}