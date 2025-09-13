import React, { useState } from 'react';
import { MessageSquare, Star, Send, Filter, Calendar, User, ThumbsUp, ThumbsDown } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card.jsx';
import { Button } from './ui/button.jsx';
import { Input } from './ui/input.jsx';
import { Textarea } from './ui/textarea.jsx';
import { Badge } from './ui/badge.jsx';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select.jsx';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs.jsx';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar.jsx';

export function FeedbackPage() {
  const [newFeedback, setNewFeedback] = useState({
    faculty: '',
    rating: 0,
    category: '',
    comment: ''
  });

  const feedbackData = [
    {
      id: 1,
      studentName: 'Anonymous Student',
      facultyName: 'Dr. Emily Chen',
      department: 'Computer Science',
      course: 'Machine Learning Fundamentals',
      rating: 5,
      category: 'Teaching Quality',
      comment: 'Excellent explanations of complex ML concepts. Dr. Chen makes the subject very accessible and engaging.',
      date: '2024-01-15',
      helpful: 12,
      verified: true
    },
    {
      id: 2,
      studentName: 'John D.',
      facultyName: 'Dr. Michael Rodriguez',
      department: 'Physics',
      course: 'Quantum Mechanics II',
      rating: 4,
      category: 'Research Guidance',
      comment: 'Great research mentor. Very knowledgeable and always available for questions. Could improve on deadline management.',
      date: '2024-01-14',
      helpful: 8,
      verified: true
    },
    {
      id: 3,
      studentName: 'Sarah M.',
      facultyName: 'Dr. Sarah Johnson',
      department: 'Biology',
      course: 'Molecular Biology Lab',
      rating: 5,
      category: 'Lab Instruction',
      comment: 'Fantastic lab instructor. Very patient and thorough in explaining experimental procedures.',
      date: '2024-01-13',
      helpful: 15,
      verified: false
    },
    {
      id: 4,
      studentName: 'Anonymous Student',
      facultyName: 'Dr. David Kim',
      department: 'Mathematics',
      course: 'Advanced Calculus',
      rating: 3,
      category: 'Communication',
      comment: 'Subject knowledge is excellent but could improve on making lectures more engaging.',
      date: '2024-01-12',
      helpful: 5,
      verified: true
    },
    {
      id: 5,
      studentName: 'Alex R.',
      facultyName: 'Dr. Lisa Wang',
      department: 'Chemistry',
      course: 'Organic Chemistry',
      rating: 4,
      category: 'Teaching Quality',
      comment: 'Clear explanations and good use of visual aids. Office hours are very helpful.',
      date: '2024-01-11',
      helpful: 9,
      verified: true
    }
  ];

  const facultyStats = [
    {
      name: 'Dr. Emily Chen',
      department: 'Computer Science',
      avgRating: 4.8,
      totalFeedback: 24,
      categories: {
        'Teaching Quality': 4.9,
        'Research Guidance': 4.7,
        'Communication': 4.8,
        'Availability': 4.6
      }
    },
    {
      name: 'Dr. Michael Rodriguez',
      department: 'Physics',
      avgRating: 4.5,
      totalFeedback: 18,
      categories: {
        'Teaching Quality': 4.4,
        'Research Guidance': 4.8,
        'Communication': 4.3,
        'Availability': 4.5
      }
    },
    {
      name: 'Dr. Sarah Johnson',
      department: 'Biology',
      avgRating: 4.6,
      totalFeedback: 21,
      categories: {
        'Teaching Quality': 4.7,
        'Research Guidance': 4.5,
        'Lab Instruction': 4.9,
        'Communication': 4.4
      }
    }
  ];

  const handleSubmitFeedback = (e) => {
    e.preventDefault();
    // Handle feedback submission
    console.log('Submitting feedback:', newFeedback);
    setNewFeedback({ faculty: '', rating: 0, category: '', comment: '' });
  };

  const handleRatingClick = (rating) => {
    setNewFeedback(prev => ({ ...prev, rating }));
  };

  const renderStars = (rating, interactive = false) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < rating
            ? 'fill-yellow-400 text-yellow-400'
            : 'text-gray-300'
        } ${interactive ? 'cursor-pointer hover:text-yellow-400' : ''}`}
        onClick={interactive ? () => handleRatingClick(i + 1) : undefined}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Faculty Feedback</h1>
          <p className="text-muted-foreground">
            Share your experience and view feedback about faculty members to help improve education quality
          </p>
        </div>

        <Tabs defaultValue="submit" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="submit" className="flex items-center gap-2">
              <Send className="h-4 w-4" />
              Submit Feedback
            </TabsTrigger>
            <TabsTrigger value="recent" className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4" />
              Recent Feedback
            </TabsTrigger>
            <TabsTrigger value="stats" className="flex items-center gap-2">
              <Star className="h-4 w-4" />
              Faculty Stats
            </TabsTrigger>
          </TabsList>

          {/* Submit Feedback */}
          <TabsContent value="submit" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Submit Faculty Feedback</CardTitle>
                <CardDescription>
                  Your feedback helps improve the quality of education. All submissions are reviewed for appropriateness.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmitFeedback} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Faculty Member</label>
                      <Select value={newFeedback.faculty} onValueChange={(value) => setNewFeedback(prev => ({ ...prev, faculty: value }))}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select faculty member" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="dr-emily-chen">Dr. Emily Chen - Computer Science</SelectItem>
                          <SelectItem value="dr-michael-rodriguez">Dr. Michael Rodriguez - Physics</SelectItem>
                          <SelectItem value="dr-sarah-johnson">Dr. Sarah Johnson - Biology</SelectItem>
                          <SelectItem value="dr-david-kim">Dr. David Kim - Mathematics</SelectItem>
                          <SelectItem value="dr-lisa-wang">Dr. Lisa Wang - Chemistry</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Category</label>
                      <Select value={newFeedback.category} onValueChange={(value) => setNewFeedback(prev => ({ ...prev, category: value }))}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="teaching-quality">Teaching Quality</SelectItem>
                          <SelectItem value="research-guidance">Research Guidance</SelectItem>
                          <SelectItem value="communication">Communication</SelectItem>
                          <SelectItem value="availability">Availability</SelectItem>
                          <SelectItem value="lab-instruction">Lab Instruction</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Rating</label>
                    <div className="flex items-center gap-1">
                      {renderStars(newFeedback.rating, true)}
                      <span className="ml-2 text-sm text-muted-foreground">
                        {newFeedback.rating > 0 ? `${newFeedback.rating} out of 5 stars` : 'Click to rate'}
                      </span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Course (Optional)</label>
                    <Input
                      placeholder="Enter course name or code"
                      className="w-full"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Comments</label>
                    <Textarea
                      placeholder="Share your experience, what went well, and areas for improvement..."
                      value={newFeedback.comment}
                      onChange={(e) => setNewFeedback(prev => ({ ...prev, comment: e.target.value }))}
                      className="min-h-32"
                    />
                  </div>

                  <div className="flex items-center gap-4">
                    <Button type="submit" className="flex items-center gap-2">
                      <Send className="h-4 w-4" />
                      Submit Feedback
                    </Button>
                    <Button type="button" variant="outline" onClick={() => setNewFeedback({ faculty: '', rating: 0, category: '', comment: '' })}>
                      Clear Form
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Recent Feedback */}
          <TabsContent value="recent" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Recent Feedback</CardTitle>
                    <CardDescription>Latest feedback submissions from students</CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <Select defaultValue="all">
                      <SelectTrigger className="w-40">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Departments</SelectItem>
                        <SelectItem value="cs">Computer Science</SelectItem>
                        <SelectItem value="physics">Physics</SelectItem>
                        <SelectItem value="biology">Biology</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button variant="outline" size="sm">
                      <Filter className="h-4 w-4 mr-2" />
                      Filter
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {feedbackData.map((feedback) => (
                    <Card key={feedback.id} className="border-l-4 border-l-primary/20">
                      <CardContent className="pt-4">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <Avatar className="w-8 h-8">
                              <AvatarFallback>
                                <User className="h-4 w-4" />
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-sm">{feedback.studentName}</span>
                                {feedback.verified && (
                                  <Badge variant="secondary" className="text-xs">Verified</Badge>
                                )}
                              </div>
                              <div className="text-xs text-muted-foreground">
                                {feedback.date} • {feedback.course}
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center gap-1 mb-1">
                              {renderStars(feedback.rating)}
                            </div>
                            <Badge variant="outline" className="text-xs">
                              {feedback.category}
                            </Badge>
                          </div>
                        </div>

                        <div className="mb-3">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="font-medium text-sm">About: {feedback.facultyName}</span>
                            <span className="text-xs text-muted-foreground">({feedback.department})</span>
                          </div>
                          <p className="text-sm text-foreground">{feedback.comment}</p>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
                              <ThumbsUp className="h-3 w-3" />
                              <span>{feedback.helpful}</span>
                            </button>
                            <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
                              <ThumbsDown className="h-3 w-3" />
                            </button>
                          </div>
                          <Button variant="ghost" size="sm" className="text-xs">
                            View Details
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Faculty Stats */}
          <TabsContent value="stats" className="space-y-6">
            <div className="grid gap-6">
              {facultyStats.map((faculty, index) => (
                <Card key={index}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg">{faculty.name}</CardTitle>
                        <CardDescription>{faculty.department}</CardDescription>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1 mb-1">
                          {renderStars(Math.round(faculty.avgRating))}
                          <span className="ml-2 font-medium">{faculty.avgRating}</span>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {faculty.totalFeedback} reviews
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {Object.entries(faculty.categories).map(([category, rating]) => (
                        <div key={category} className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="font-medium">{category}</span>
                            <span>{rating}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            {renderStars(Math.round(rating))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
