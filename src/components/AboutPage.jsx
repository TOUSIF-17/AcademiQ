import React from 'react';
import { Target, Users, Award, TrendingUp, BookOpen, Brain, BarChart, Search } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card.jsx';
import { Badge } from './ui/badge.jsx';
import { ImageWithFallback } from './figma/ImageWithFallback.jsx';

export function AboutPage() {
  const features = [
    {
      icon: Search,
      title: 'AI-Powered Research Summarization',
      description: 'Our advanced natural language processing algorithms automatically analyze and summarize research publications, making complex academic work accessible at a glance.'
    },
    {
      icon: BarChart,
      title: 'Comprehensive Analytics Dashboard',
      description: 'Real-time insights into publication trends, citation patterns, collaboration networks, and research impact metrics across departments and institutions.'
    },
    {
      icon: Users,
      title: 'Dynamic Faculty Profiles',
      description: 'Detailed profiles showcasing research interests, publication history, collaboration networks, and academic achievements with automatic updates.'
    },
    {
      icon: Award,
      title: 'Intelligent Ranking System',
      description: 'Multi-dimensional ranking algorithms that consider publication quality, citation impact, research diversity, and academic contributions.'
    },
    {
      icon: TrendingUp,
      title: 'Trend Analysis & Forecasting',
      description: 'Identify emerging research areas, predict future trends, and discover collaboration opportunities using machine learning models.'
    },
    {
      icon: Brain,
      title: 'Personalized Recommendations',
      description: 'AI-driven suggestions for research collaborations, funding opportunities, and academic networking based on research profiles and interests.'
    }
  ];

  const objectives = [
    {
      title: 'Enhanced Accessibility',
      description: 'Make research outputs more accessible through AI-powered summarization and intelligent categorization.',
      impact: 'Reduces time to understand research by 70%'
    },
    {
      title: 'Improved Comparability',
      description: 'Standardize research evaluation metrics to enable fair and comprehensive faculty performance comparison.',
      impact: 'Objective evaluation across 15+ metrics'
    },
    {
      title: 'Data-Driven Decisions',
      description: 'Provide institutional leaders with comprehensive analytics for informed strategic decision-making.',
      impact: 'Supports decisions affecting 10K+ faculty'
    },
    {
      title: 'Faculty Visibility',
      description: 'Increase faculty visibility and recognition through comprehensive profiles and achievement tracking.',
      impact: 'Enhanced profiles for researchers worldwide'
    }
  ];

  const stats = [
    { number: '500+', label: 'Partner Institutions' },
    { number: '10K+', label: 'Faculty Profiles' },
    { number: '1M+', label: 'Publications Analyzed' },
    { number: '95%', label: 'Accuracy Rate' }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-foreground mb-4">About AcademiQ</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Revolutionizing academic research analytics through artificial intelligence and 
            data-driven insights to enhance institutional decision-making and faculty visibility.
          </p>
        </div>

        {/* Mission Statement */}
        <Card className="mb-16 bg-gradient-to-r from-primary/5 to-secondary/5 border-primary/10">
          <CardContent className="p-8 text-center">
            <Target className="h-12 w-12 text-primary mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-foreground mb-4">Our Mission</h2>
            <p className="text-lg text-muted-foreground max-w-4xl mx-auto">
              To make research outputs more accessible, summarized, and comparable, ultimately enhancing 
              faculty visibility, institutional analytics, and decision-making through advanced AI technologies 
              and comprehensive data analysis.
            </p>
          </CardContent>
        </Card>

        {/* Key Objectives */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">Key Objectives</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {objectives.map((objective, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-xl">{objective.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{objective.description}</p>
                  <Badge variant="secondary" className="text-sm">
                    {objective.impact}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Core Features */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">Core Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="group hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Technology Stack */}
        <section className="mb-16">
          <Card className="bg-gradient-to-br from-accent/20 to-secondary/20">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl mb-4">Powered by Advanced Technology</CardTitle>
              <CardDescription className="text-lg">
                Built with cutting-edge AI and machine learning technologies
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                <div>
                  <Brain className="h-8 w-8 text-primary mx-auto mb-2" />
                  <h4 className="font-semibold mb-1">Natural Language Processing</h4>
                  <p className="text-sm text-muted-foreground">Advanced text analysis and summarization</p>
                </div>
                <div>
                  <BarChart className="h-8 w-8 text-primary mx-auto mb-2" />
                  <h4 className="font-semibold mb-1">Machine Learning</h4>
                  <p className="text-sm text-muted-foreground">Predictive analytics and pattern recognition</p>
                </div>
                <div>
                  <TrendingUp className="h-8 w-8 text-primary mx-auto mb-2" />
                  <h4 className="font-semibold mb-1">Data Visualization</h4>
                  <p className="text-sm text-muted-foreground">Interactive dashboards and insights</p>
                </div>
                <div>
                  <BookOpen className="h-8 w-8 text-primary mx-auto mb-2" />
                  <h4 className="font-semibold mb-1">Knowledge Graphs</h4>
                  <p className="text-sm text-muted-foreground">Research relationship mapping</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Statistics */}
        <section className="mb-16 bg-primary text-primary-foreground rounded-2xl p-8">
          <h2 className="text-3xl font-bold text-center mb-12">Impact by Numbers</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold mb-2">{stat.number}</div>
                <div className="text-lg opacity-90">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Research Paper Reference */}
        <section className="mb-16">
          <Card className="border-primary/20">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">Based on Rigorous Research</CardTitle>
              <CardDescription className="text-lg">
                Our platform is built on solid academic foundations and peer-reviewed research
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc1Nzc0NTYyN3ww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Research analytics dashboard"
                className="w-full max-w-2xl mx-auto h-64 object-cover rounded-lg mb-6"
              />
              <p className="text-muted-foreground max-w-3xl mx-auto mb-6">
                AcademiQ is developed based on comprehensive research in faculty analytics, 
                research publication analysis, and institutional performance measurement. 
                Our methodologies have been validated through extensive testing and peer review.
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                <Badge variant="outline">Peer Reviewed</Badge>
                <Badge variant="outline">Evidence Based</Badge>
                <Badge variant="outline">Academically Validated</Badge>
                <Badge variant="outline">Industry Tested</Badge>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Future Vision */}
        <section className="text-center">
          <Card className="bg-gradient-to-r from-secondary/10 to-accent/10">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">Our Vision for the Future</h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                We envision a world where academic research is seamlessly connected, easily discoverable, 
                and its impact is clearly measurable. Through continuous innovation in AI and data analytics, 
                we're building the future of academic research intelligence.
              </p>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
