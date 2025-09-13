import React from 'react';
import { ArrowRight, BookOpen, TrendingUp, Users, Award, Brain, Search, BarChart } from 'lucide-react';
import { Button } from './ui/button.jsx';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card.jsx';
import { ImageWithFallback } from './figma/ImageWithFallback.jsx';

export function LandingPage({ onSignIn, onLearnMore }) {
  const features = [
    {
      icon: Search,
      title: 'Research Summarization',
      description: 'AI-powered summarization of research publications for quick insights and comparison.'
    },
    {
      icon: BarChart,
      title: 'Analytics Dashboard',
      description: 'Comprehensive analytics on publication trends, impact metrics, and research output.'
    },
    {
      icon: Users,
      title: 'Faculty Profiles',
      description: 'Detailed faculty profiles with research interests, publications, and collaboration networks.'
    },
    {
      icon: Award,
      title: 'Ranking System',
      description: 'Dynamic ranking system based on publication quality, citations, and research impact.'
    },
    {
      icon: TrendingUp,
      title: 'Trend Analysis',
      description: 'Identify emerging research trends and collaboration opportunities across departments.'
    },
    {
      icon: Brain,
      title: 'AI-Driven Insights',
      description: 'Machine learning algorithms provide personalized recommendations and insights.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/20 to-secondary/30">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
                Transform Academic
                <span className="text-primary block">Research Analytics</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl">
                Make research outputs more accessible, summarized, and comparable. Enhance faculty visibility, 
                institutional analytics, and data-driven decision-making with AI-powered insights.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button onClick={onSignIn} size="lg" className="text-lg px-8 py-3 group">
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button onClick={onLearnMore} variant="outline" size="lg" className="text-lg px-8 py-3">
                  Learn More
                </Button>
              </div>
            </div>
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1741639928703-2d09e886cc61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY2FkZW1pYyUyMHJlc2VhcmNoJTIwdW5pdmVyc2l0eSUyMGNhbXB1c3xlbnwxfHx8fDE3NTc3NTI0ODh8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Academic research campus"
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Powerful Features for Academic Excellence
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our comprehensive platform provides everything you need to analyze, understand, 
              and optimize academic research output and faculty performance.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/20">
                  <CardHeader>
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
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
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Trusted by Leading Institutions
            </h2>
            <p className="text-xl opacity-90 max-w-3xl mx-auto">
              Join thousands of researchers and institutions already using AcademiQ 
              to enhance their academic research analytics and decision-making.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: '500+', label: 'Institutions' },
              { number: '10K+', label: 'Faculty Members' },
              { number: '1M+', label: 'Publications Analyzed' },
              { number: '95%', label: 'User Satisfaction' }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold mb-2">{stat.number}</div>
                <div className="text-lg opacity-90">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-accent to-secondary/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <BookOpen className="h-16 w-16 text-primary mx-auto mb-8" />
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
            Ready to Transform Your Research Analytics?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join the academic revolution. Start making data-driven decisions 
            and unlock the full potential of your institution's research output.
          </p>
          <Button onClick={onSignIn} size="lg" className="text-lg px-12 py-4 group">
            Start Your Journey
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </section>
    </div>
  );
}
