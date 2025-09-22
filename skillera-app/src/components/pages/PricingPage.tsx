import { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Switch } from '../ui/switch';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';
import { 
  Check, 
  X, 
  Star, 
  Users, 
  Clock, 
  Award, 
  BookOpen,
  Headphones,
  Download,
  Shield,
  Zap
} from 'lucide-react';

interface PricingPageProps {
  onNavigate: (page: string) => void;
}

export function PricingPage({ onNavigate }: PricingPageProps) {
  const [isAnnual, setIsAnnual] = useState(false);

  const plans = [
    {
      id: 'free',
      name: 'Free',
      description: 'Perfect for getting started',
      price: { monthly: 0, annual: 0 },
      popular: false,
      features: [
        'Access to 50+ free courses',
        'Basic video quality',
        'Community discussion forums',
        'Mobile app access',
        'Progress tracking',
        'Limited practice exercises'
      ],
      limitations: [
        'No certificates',
        'No downloadable content',
        'No instructor support',
        'Ads between lessons'
      ],
      cta: 'Get Started Free',
      highlight: false
    },
    {
      id: 'plus',
      name: 'Plus',
      description: 'Most popular for serious learners',
      price: { monthly: 29, annual: 19 },
      popular: true,
      features: [
        'Access to 1000+ courses',
        'HD video quality',
        'Downloadable content',
        'Certificates of completion',
        'No ads',
        'Basic instructor support',
        'Practice exercises & quizzes',
        'Mobile offline viewing',
        'Progress analytics'
      ],
      limitations: [],
      cta: 'Start Plus Trial',
      highlight: true
    },
    {
      id: 'premium',
      name: 'Premium',
      description: 'For advanced learners and professionals',
      price: { monthly: 59, annual: 39 },
      popular: false,
      features: [
        'Everything in Plus',
        'Access to all premium courses',
        '4K video quality',
        'Priority instructor support',
        'Live Q&A sessions',
        'Career guidance sessions',
        'Advanced analytics',
        'Custom learning paths',
        'Team collaboration tools',
        'Early access to new courses'
      ],
      limitations: [],
      cta: 'Start Premium Trial',
      highlight: false
    },
    {
      id: 'teams',
      name: 'Teams',
      description: 'For schools and organizations',
      price: { monthly: 99, annual: 79 },
      popular: false,
      features: [
        'Everything in Premium',
        'Up to 25 team members',
        'Admin dashboard',
        'Progress reporting',
        'Bulk enrollment',
        'Custom branding',
        'API access',
        'SSO integration',
        'Dedicated account manager',
        'Custom course requests'
      ],
      limitations: [],
      cta: 'Contact Sales',
      highlight: false
    }
  ];

  const comparison = [
    {
      feature: 'Course Library Access',
      free: '50+ courses',
      plus: '1000+ courses',
      premium: 'All courses + Premium content',
      teams: 'All courses + Custom content'
    },
    {
      feature: 'Video Quality',
      free: 'Standard (720p)',
      plus: 'HD (1080p)',
      premium: '4K Ultra HD',
      teams: '4K Ultra HD'
    },
    {
      feature: 'Certificates',
      free: false,
      plus: true,
      premium: true,
      teams: true
    },
    {
      feature: 'Downloadable Content',
      free: false,
      plus: true,
      premium: true,
      teams: true
    },
    {
      feature: 'Instructor Support',
      free: false,
      plus: 'Basic',
      premium: 'Priority',
      teams: 'Dedicated'
    },
    {
      feature: 'Live Sessions',
      free: false,
      plus: false,
      premium: true,
      teams: true
    },
    {
      feature: 'Team Management',
      free: false,
      plus: false,
      premium: false,
      teams: true
    },
    {
      feature: 'Analytics & Reporting',
      free: 'Basic',
      plus: 'Standard',
      premium: 'Advanced',
      teams: 'Enterprise'
    }
  ];

  const faq = [
    {
      question: 'Can I switch plans at any time?',
      answer: 'Yes, you can upgrade or downgrade your plan at any time. If you upgrade, you\'ll be charged the prorated difference immediately. If you downgrade, the change will take effect at your next billing cycle.'
    },
    {
      question: 'Is there a free trial for paid plans?',
      answer: 'Yes, we offer a 14-day free trial for both Plus and Premium plans. You can cancel anytime during the trial period without being charged.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and bank transfers for annual plans.'
    },
    {
      question: 'Can I cancel my subscription?',
      answer: 'Yes, you can cancel your subscription at any time from your account settings. You\'ll continue to have access until the end of your current billing period.'
    },
    {
      question: 'Do you offer student discounts?',
      answer: 'Yes, we offer a 50% discount for students with a valid .edu email address. Contact our support team to apply for the student discount.'
    },
    {
      question: 'What happens to my progress if I cancel?',
      answer: 'Your progress and certificates earned will be saved in your account. You can access them again if you resubscribe in the future.'
    },
    {
      question: 'Is there a money-back guarantee?',
      answer: 'Yes, we offer a 30-day money-back guarantee for all paid plans. If you\'re not satisfied, we\'ll refund your payment in full.'
    },
    {
      question: 'Can I buy courses individually?',
      answer: 'Currently, we only offer subscription-based access to our course library. This gives you access to all courses for one low monthly price.'
    }
  ];

  const getPrice = (plan: typeof plans[0]) => {
    return isAnnual ? plan.price.annual : plan.price.monthly;
  };

  const getSavings = (plan: typeof plans[0]) => {
    if (plan.price.monthly === 0) return 0;
    return Math.round(((plan.price.monthly * 12 - plan.price.annual * 12) / (plan.price.monthly * 12)) * 100);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary/5 to-secondary/5 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-4 max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl">Choose Your Learning Plan</h1>
            <p className="text-xl text-muted-foreground">
              Unlock your potential with our flexible pricing options designed for learners at every stage
            </p>
            <div className="flex items-center justify-center space-x-4 pt-8">
              <span className={`${!isAnnual ? 'text-primary' : 'text-muted-foreground'}`}>
                Monthly
              </span>
              <Switch
                checked={isAnnual}
                onCheckedChange={setIsAnnual}
              />
              <span className={`${isAnnual ? 'text-primary' : 'text-muted-foreground'}`}>
                Annual
              </span>
              <Badge className="bg-green-100 text-green-700 border-green-200">
                Save up to 34%
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {plans.map((plan) => (
            <Card 
              key={plan.id} 
              className={`relative ${plan.highlight ? 'border-primary shadow-lg scale-105' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-primary">Most Popular</Badge>
                </div>
              )}
              <CardHeader className="text-center space-y-4">
                <div>
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <p className="text-muted-foreground">{plan.description}</p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-baseline justify-center space-x-2">
                    <span className="text-4xl font-bold">
                      ${getPrice(plan)}
                    </span>
                    <span className="text-muted-foreground">
                      /{isAnnual ? 'year' : 'month'}
                    </span>
                  </div>
                  {isAnnual && plan.price.monthly > 0 && (
                    <div className="text-sm text-green-600">
                      Save {getSavings(plan)}% annually
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <Button 
                  className={`w-full ${plan.highlight ? '' : 'variant-outline'}`}
                  variant={plan.highlight ? 'default' : 'outline'}
                  onClick={() => onNavigate('auth')}
                >
                  {plan.cta}
                </Button>
                
                <div className="space-y-3">
                  <h4 className="font-medium">What's included:</h4>
                  <ul className="space-y-2">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start space-x-2 text-sm">
                        <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  {plan.limitations.length > 0 && (
                    <div className="pt-3 border-t">
                      <ul className="space-y-2">
                        {plan.limitations.map((limitation, index) => (
                          <li key={index} className="flex items-start space-x-2 text-sm text-muted-foreground">
                            <X className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                            <span>{limitation}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Feature Comparison */}
      <div className="bg-muted/20 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl">Compare Plans</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              See exactly what's included in each plan to make the best choice for your learning goals
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full bg-background rounded-lg shadow">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-6 font-medium">Features</th>
                  <th className="text-center p-6 font-medium">Free</th>
                  <th className="text-center p-6 font-medium">Plus</th>
                  <th className="text-center p-6 font-medium">Premium</th>
                  <th className="text-center p-6 font-medium">Teams</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row, index) => (
                  <tr key={index} className="border-b last:border-b-0">
                    <td className="p-6 font-medium">{row.feature}</td>
                    <td className="text-center p-6">
                      {typeof row.free === 'boolean' ? (
                        row.free ? (
                          <Check className="h-5 w-5 text-green-600 mx-auto" />
                        ) : (
                          <X className="h-5 w-5 text-muted-foreground mx-auto" />
                        )
                      ) : (
                        <span className="text-sm">{row.free}</span>
                      )}
                    </td>
                    <td className="text-center p-6">
                      {typeof row.plus === 'boolean' ? (
                        row.plus ? (
                          <Check className="h-5 w-5 text-green-600 mx-auto" />
                        ) : (
                          <X className="h-5 w-5 text-muted-foreground mx-auto" />
                        )
                      ) : (
                        <span className="text-sm">{row.plus}</span>
                      )}
                    </td>
                    <td className="text-center p-6">
                      {typeof row.premium === 'boolean' ? (
                        row.premium ? (
                          <Check className="h-5 w-5 text-green-600 mx-auto" />
                        ) : (
                          <X className="h-5 w-5 text-muted-foreground mx-auto" />
                        )
                      ) : (
                        <span className="text-sm">{row.premium}</span>
                      )}
                    </td>
                    <td className="text-center p-6">
                      {typeof row.teams === 'boolean' ? (
                        row.teams ? (
                          <Check className="h-5 w-5 text-green-600 mx-auto" />
                        ) : (
                          <X className="h-5 w-5 text-muted-foreground mx-auto" />
                        )
                      ) : (
                        <span className="text-sm">{row.teams}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Trust Indicators */}
      <div className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl">Trusted by Students Worldwide</h2>
            <p className="text-xl text-muted-foreground">
              Join thousands of learners who have chosen EduLearn for their education
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <div className="text-3xl font-bold">50K+</div>
              <div className="text-muted-foreground">Active Students</div>
            </div>
            <div className="space-y-2">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <BookOpen className="h-8 w-8 text-primary" />
              </div>
              <div className="text-3xl font-bold">1000+</div>
              <div className="text-muted-foreground">Expert Courses</div>
            </div>
            <div className="space-y-2">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <div className="text-3xl font-bold">25K+</div>
              <div className="text-muted-foreground">Certificates Issued</div>
            </div>
            <div className="space-y-2">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Star className="h-8 w-8 text-primary" />
              </div>
              <div className="text-3xl font-bold">4.8</div>
              <div className="text-muted-foreground">Average Rating</div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="bg-muted/20 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl">Frequently Asked Questions</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Have questions? We have answers. If you can't find what you're looking for, contact our support team.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="w-full space-y-4">
              {faq.map((item, index) => (
                <Card key={index}>
                  <AccordionItem value={`faq-${index}`} className="border-none">
                    <AccordionTrigger className="px-6 py-4 hover:no-underline">
                      <span className="text-left">{item.question}</span>
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pb-4 text-muted-foreground">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                </Card>
              ))}
            </Accordion>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl">Ready to Start Learning?</h2>
            <p className="text-xl text-muted-foreground">
              Join thousands of students who are already building their future with EduLearn. 
              Start your free trial today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" onClick={() => onNavigate('auth')}>
                Start Free Trial
              </Button>
              <Button size="lg" variant="outline" onClick={() => onNavigate('contact')}>
                Contact Sales
              </Button>
            </div>
            <div className="flex items-center justify-center space-x-6 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Shield className="h-4 w-4" />
                <span>30-day guarantee</span>
              </div>
              <div className="flex items-center space-x-2">
                <Zap className="h-4 w-4" />
                <span>Instant access</span>
              </div>
              <div className="flex items-center space-x-2">
                <Headphones className="h-4 w-4" />
                <span>24/7 support</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}