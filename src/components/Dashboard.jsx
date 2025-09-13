import React from 'react';
import { BarChart3, Users, TrendingUp, Award, BookOpen, Star, ArrowUp, ArrowDown } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card.jsx';
import { Button } from './ui/button.jsx';
import { Badge } from './ui/badge.jsx';
import { Progress } from './ui/progress.jsx';
import { ImageWithFallback } from './figma/ImageWithFallback.jsx';

export function Dashboard() {
  const stats = [
    {
      title: 'Total Publications',
      value: '1,247',
      change: '+12%',
      trend: 'up',
      icon: BookOpen,
      color: 'text-blue-600'
    },
    {
      title: 'Active Faculty',
      value: '89',
      change: '+3%',
      trend: 'up',
      icon: Users,
      color: 'text-green-600'
    },
    {
      title: 'Citation Impact',
      value: '4.2K',
      change: '+18%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-purple-600'
    },
    {
      title: 'Research Awards',
      value: '23',
      change: '+5%',
      trend: 'up',
      icon: Award,
      color: 'text-orange-600'
    }
  ];

  const topFaculty = [
    {
      name: 'Dr. Emily Chen',
      department: 'Computer Science',
      publications: 42,
      citations: 1203,
      hIndex: 18,
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b550?w=150&h=150&fit=crop&crop=face'
    },
    {
      name: 'Dr. Michael Rodriguez',
      department: 'Physics',
      publications: 38,
      citations: 987,
      hIndex: 16,
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
    },
    {
      name: 'Dr. Sarah Johnson',
      department: 'Biology',
      publications: 35,
      citations: 856,
      hIndex: 15,
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
    },
    {
      name: 'Dr. David Kim',
      department: 'Mathematics',
      publications: 31,
      citations: 743,
      hIndex: 14,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
    }
  ];

  const researchTrends = [
    { topic: 'Artificial Intelligence', growth: 85, papers: 156 },
    { topic: 'Climate Change', growth: 73, papers: 89 },
    { topic: 'Biotechnology', growth: 68, papers: 94 },
    { topic: 'Quantum Computing', growth: 62, papers: 43 },
    { topic: 'Renewable Energy', growth: 55, papers: 67 }
  ];

  const recentPublications = [
    {
      title: 'Machine Learning Applications in Climate Modeling',
      authors: 'Dr. Chen, E., Dr. Wilson, J.',
      journal: 'Nature Climate Change',
      date: '2024-01-15',
      citations: 23
    },
    {
      title: 'Quantum Algorithms for Optimization Problems',
      authors: 'Dr. Kim, D., Dr. Martinez, L.',
      journal: 'Physical Review Letters',
      date: '2024-01-12',
      citations: 18
    },
    {
      title: 'CRISPR Gene Editing in Therapeutic Applications',
      authors: 'Dr. Johnson, S., Dr. Brown, M.',
      journal: 'Cell',
      date: '2024-01-10',
      citations: 31
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Research Analytics Dashboard</h1>
          <p className="text-muted-foreground">
            Comprehensive overview of your institution's research performance and trends
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            const TrendIcon = stat.trend === 'up' ? ArrowUp : ArrowDown;
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {stat.title}
                  </CardTitle>
                  <Icon className={`h-5 w-5 ${stat.color}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground mb-1">{stat.value}</div>
                  <div className="flex items-center text-sm">
                    <TrendIcon className="h-4 w-4 text-green-600 mr-1" />
                    <span className="text-green-600">{stat.change}</span>
                    <span className="text-muted-foreground ml-1">from last month</span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Top Faculty */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Top Performing Faculty
              </CardTitle>
              <CardDescription>Faculty members ranked by research impact and productivity</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topFaculty.map((faculty, index) => (
                  <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-accent/20 hover:bg-accent/30 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <ImageWithFallback
                          src={faculty.avatar}
                          alt={faculty.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        <Badge className="absolute -top-1 -right-1 text-xs px-1 min-w-0">
                          #{index + 1}
                        </Badge>
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">{faculty.name}</h4>
                        <p className="text-sm text-muted-foreground">{faculty.department}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-4 text-sm">
                        <div>
                          <div className="font-medium">{faculty.publications}</div>
                          <div className="text-muted-foreground">Publications</div>
                        </div>
                        <div>
                          <div className="font-medium">{faculty.citations}</div>
                          <div className="text-muted-foreground">Citations</div>
                        </div>
                        <div>
                          <div className="font-medium">{faculty.hIndex}</div>
                          <div className="text-muted-foreground">H-Index</div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Research Trends */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Trending Topics
              </CardTitle>
              <CardDescription>Research areas with highest growth</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {researchTrends.map((trend, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-foreground">{trend.topic}</span>
                      <span className="text-sm text-muted-foreground">{trend.papers} papers</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Progress value={trend.growth} className="flex-1" />
                      <span className="text-sm text-muted-foreground w-10 text-right">{trend.growth}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Publications */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  Recent Publications
                </CardTitle>
                <CardDescription>Latest research outputs from your institution</CardDescription>
              </div>
              <Button variant="outline" size="sm">View All</Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentPublications.map((pub, index) => (
                <div key={index} className="flex items-start justify-between p-4 rounded-lg border border-border hover:bg-accent/20 transition-colors">
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground mb-1">{pub.title}</h4>
                    <p className="text-sm text-muted-foreground mb-2">{pub.authors}</p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span>{pub.journal}</span>
                      <span>{pub.date}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 ml-4">
                    <Star className="h-4 w-4 text-yellow-500" />
                    <span className="text-sm font-medium">{pub.citations}</span>
                    <span className="text-xs text-muted-foreground">citations</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
