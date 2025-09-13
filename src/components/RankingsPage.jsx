import React, { useState } from 'react';
import { Trophy, Medal, Award, TrendingUp, Users, BookOpen, Star, Filter, Calendar } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card.jsx';
import { Button } from './ui/button.jsx';
import { Badge } from './ui/badge.jsx';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select.jsx';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs.jsx';
import { Progress } from './ui/progress.jsx';
import { ImageWithFallback } from './figma/ImageWithFallback.jsx';

export function RankingsPage() {
  const [timeframe, setTimeframe] = useState('annual');
  const [category, setCategory] = useState('overall');

  const facultyRankings = [
    {
      rank: 1,
      name: 'Dr. Emily Chen',
      department: 'Computer Science',
      score: 98.5,
      publications: 42,
      citations: 1203,
      hIndex: 18,
      grants: 850000,
      change: '+2',
      trend: 'up',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b550?w=150&h=150&fit=crop&crop=face'
    },
    {
      rank: 2,
      name: 'Dr. James Thompson',
      department: 'Engineering',
      score: 95.2,
      publications: 45,
      citations: 1089,
      hIndex: 17,
      grants: 720000,
      change: '0',
      trend: 'stable',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face'
    },
    {
      rank: 3,
      name: 'Dr. Michael Rodriguez',
      department: 'Physics',
      score: 92.8,
      publications: 38,
      citations: 987,
      hIndex: 16,
      grants: 680000,
      change: '+1',
      trend: 'up',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
    },
    {
      rank: 4,
      name: 'Dr. Sarah Johnson',
      department: 'Biology',
      score: 89.6,
      publications: 35,
      citations: 856,
      hIndex: 15,
      grants: 590000,
      change: '-1',
      trend: 'down',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
    },
    {
      rank: 5,
      name: 'Dr. David Kim',
      department: 'Mathematics',
      score: 87.3,
      publications: 31,
      citations: 743,
      hIndex: 14,
      grants: 450000,
      change: '+3',
      trend: 'up',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
    }
  ];

  const departmentRankings = [
    {
      rank: 1,
      name: 'Computer Science',
      faculty: 24,
      publications: 342,
      totalCitations: 8945,
      avgHIndex: 12.8,
      grants: 4200000,
      score: 94.2,
      change: '+1'
    },
    {
      rank: 2,
      name: 'Engineering',
      faculty: 31,
      publications: 298,
      totalCitations: 7632,
      avgHIndex: 11.4,
      grants: 3800000,
      score: 91.7,
      change: '-1'
    },
    {
      rank: 3,
      name: 'Physics',
      faculty: 18,
      publications: 245,
      totalCitations: 6823,
      avgHIndex: 13.2,
      grants: 3200000,
      score: 89.5,
      change: '0'
    },
    {
      rank: 4,
      name: 'Biology',
      faculty: 27,
      publications: 289,
      totalCitations: 6156,
      avgHIndex: 10.8,
      grants: 2900000,
      score: 86.3,
      change: '+2'
    },
    {
      rank: 5,
      name: 'Mathematics',
      faculty: 16,
      publications: 198,
      totalCitations: 4967,
      avgHIndex: 12.1,
      grants: 1800000,
      score: 83.9,
      change: '-1'
    }
  ];

  const researchAreas = [
    { area: 'Artificial Intelligence', score: 96.8, faculty: 15, publications: 178 },
    { area: 'Climate Change', score: 94.2, faculty: 22, publications: 145 },
    { area: 'Biotechnology', score: 91.5, faculty: 18, publications: 132 },
    { area: 'Quantum Computing', score: 89.7, faculty: 8, publications: 67 },
    { area: 'Renewable Energy', score: 87.3, faculty: 19, publications: 98 }
  ];

  const getRankIcon = (rank) => {
    if (rank === 1) return <Trophy className="h-5 w-5 text-yellow-500" />;
    if (rank === 2) return <Medal className="h-5 w-5 text-gray-400" />;
    if (rank === 3) return <Award className="h-5 w-5 text-amber-600" />;
    return <span className="text-lg font-bold text-muted-foreground">#{rank}</span>;
  };

  const getTrendColor = (trend) => {
    if (trend === 'up') return 'text-green-600';
    if (trend === 'down') return 'text-red-600';
    return 'text-muted-foreground';
  };

  const getTrendIcon = (change) => {
    const num = parseInt(change);
    if (num > 0) return '↗';
    if (num < 0) return '↘';
    return '→';
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Research Rankings</h1>
          <p className="text-muted-foreground">
            Performance rankings based on research output, impact, and academic excellence
          </p>
        </div>

        {/* Filters */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <Select value={timeframe} onValueChange={setTimeframe}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Timeframe" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="quarterly">Quarterly</SelectItem>
                  <SelectItem value="annual">Annual</SelectItem>
                  <SelectItem value="all-time">All Time</SelectItem>
                </SelectContent>
              </Select>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="overall">Overall Performance</SelectItem>
                  <SelectItem value="publications">Publications</SelectItem>
                  <SelectItem value="citations">Citations</SelectItem>
                  <SelectItem value="grants">Grant Funding</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" className="flex items-center gap-2">
                <Filter className="h-4 w-4" />
                More Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Rankings Tabs */}
        <Tabs defaultValue="faculty" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="faculty" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              Faculty Rankings
            </TabsTrigger>
            <TabsTrigger value="departments" className="flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              Department Rankings
            </TabsTrigger>
            <TabsTrigger value="research" className="flex items-center gap-2">
              <Star className="h-4 w-4" />
              Research Areas
            </TabsTrigger>
          </TabsList>

          {/* Faculty Rankings */}
          <TabsContent value="faculty" className="space-y-4">
            <div className="grid gap-4">
              {facultyRankings.map((faculty) => (
                <Card key={faculty.rank} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-accent">
                          {getRankIcon(faculty.rank)}
                        </div>
                        <ImageWithFallback
                          src={faculty.avatar}
                          alt={faculty.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        <div>
                          <h3 className="text-lg font-semibold text-foreground">{faculty.name}</h3>
                          <p className="text-sm text-muted-foreground">{faculty.department}</p>
                        </div>
                        <Badge variant="outline" className="ml-2">
                          Score: {faculty.score}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-6 text-sm">
                        <div className="text-center">
                          <div className="font-semibold">{faculty.publications}</div>
                          <div className="text-muted-foreground">Publications</div>
                        </div>
                        <div className="text-center">
                          <div className="font-semibold">{faculty.citations}</div>
                          <div className="text-muted-foreground">Citations</div>
                        </div>
                        <div className="text-center">
                          <div className="font-semibold">{faculty.hIndex}</div>
                          <div className="text-muted-foreground">H-Index</div>
                        </div>
                        <div className="text-center">
                          <div className="font-semibold">${(faculty.grants / 1000)}K</div>
                          <div className="text-muted-foreground">Grants</div>
                        </div>
                        <div className={`text-center ${getTrendColor(faculty.trend)}`}>
                          <div className="font-semibold">
                            {getTrendIcon(faculty.change)} {faculty.change !== '0' && Math.abs(parseInt(faculty.change))}
                          </div>
                          <div className="text-xs">Change</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Department Rankings */}
          <TabsContent value="departments" className="space-y-4">
            <div className="grid gap-4">
              {departmentRankings.map((dept) => (
                <Card key={dept.rank} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-accent">
                          {getRankIcon(dept.rank)}
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-foreground">{dept.name}</h3>
                          <p className="text-sm text-muted-foreground">{dept.faculty} faculty members</p>
                        </div>
                        <Badge variant="outline" className="ml-2">
                          Score: {dept.score}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-6 text-sm">
                        <div className="text-center">
                          <div className="font-semibold">{dept.publications}</div>
                          <div className="text-muted-foreground">Publications</div>
                        </div>
                        <div className="text-center">
                          <div className="font-semibold">{dept.totalCitations}</div>
                          <div className="text-muted-foreground">Citations</div>
                        </div>
                        <div className="text-center">
                          <div className="font-semibold">{dept.avgHIndex}</div>
                          <div className="text-muted-foreground">Avg H-Index</div>
                        </div>
                        <div className="text-center">
                          <div className="font-semibold">${(dept.grants / 1000000).toFixed(1)}M</div>
                          <div className="text-muted-foreground">Total Grants</div>
                        </div>
                        <div className="text-center text-muted-foreground">
                          <div className="font-semibold">
                            {getTrendIcon(dept.change)} {dept.change !== '0' && Math.abs(parseInt(dept.change))}
                          </div>
                          <div className="text-xs">Change</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Research Areas */}
          <TabsContent value="research" className="space-y-4">
            <div className="grid gap-4">
              {researchAreas.map((area, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-accent">
                          {getRankIcon(index + 1)}
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-foreground">{area.area}</h3>
                          <p className="text-sm text-muted-foreground">
                            {area.faculty} faculty • {area.publications} publications
                          </p>
                        </div>
                      </div>
                      <Badge variant="outline">Score: {area.score}</Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>Research Excellence Score</span>
                        <span className="font-medium">{area.score}%</span>
                      </div>
                      <Progress value={area.score} className="h-2" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Bottom Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Faculty Ranked
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">127</div>
              <p className="text-xs text-muted-foreground">+8 from last period</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Average Ranking Score
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">78.4</div>
              <p className="text-xs text-muted-foreground">+2.3 improvement</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Top Performers
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">15</div>
              <p className="text-xs text-muted-foreground">Score above 90</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
