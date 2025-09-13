import React, { useState } from 'react';
import { Search, Filter, SortAsc, Users, BookOpen, Award, ExternalLink, Mail, MapPin } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card.jsx';
import { Button } from './ui/button.jsx';
import { Input } from './ui/input.jsx';
import { Badge } from './ui/badge.jsx';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select.jsx';
import { ImageWithFallback } from './figma/ImageWithFallback.jsx';

export function FacultyPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [sortBy, setSortBy] = useState('name');

  const facultyMembers = [
    {
      id: 1,
      name: 'Dr. Emily Chen',
      title: 'Professor of Computer Science',
      department: 'Computer Science',
      email: 'e.chen@university.edu',
      office: 'CS Building, Room 301',
      specializations: ['Machine Learning', 'AI Ethics', 'Data Mining'],
      publications: 42,
      citations: 1203,
      hIndex: 18,
      recentPapers: [
        'Deep Learning for Climate Prediction Models',
        'Ethical AI in Healthcare Applications',
        'Federated Learning Privacy Enhancement'
      ],
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b550?w=150&h=150&fit=crop&crop=face'
    },
    {
      id: 2,
      name: 'Dr. Michael Rodriguez',
      title: 'Associate Professor of Physics',
      department: 'Physics',
      email: 'm.rodriguez@university.edu',
      office: 'Physics Building, Room 205',
      specializations: ['Quantum Mechanics', 'Particle Physics', 'Theoretical Physics'],
      publications: 38,
      citations: 987,
      hIndex: 16,
      recentPapers: [
        'Quantum Entanglement in Many-Body Systems',
        'Novel Approaches to Dark Matter Detection',
        'Supersymmetry and String Theory Applications'
      ],
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
    },
    {
      id: 3,
      name: 'Dr. Sarah Johnson',
      title: 'Professor of Biology',
      department: 'Biology',
      email: 's.johnson@university.edu',
      office: 'Life Sciences Building, Room 412',
      specializations: ['Molecular Biology', 'Genetics', 'CRISPR Technology'],
      publications: 35,
      citations: 856,
      hIndex: 15,
      recentPapers: [
        'CRISPR Applications in Cancer Therapy',
        'Gene Expression Regulation Mechanisms',
        'Stem Cell Differentiation Pathways'
      ],
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
    },
    {
      id: 4,
      name: 'Dr. David Kim',
      title: 'Associate Professor of Mathematics',
      department: 'Mathematics',
      email: 'd.kim@university.edu',
      office: 'Math Building, Room 156',
      specializations: ['Applied Mathematics', 'Optimization', 'Numerical Analysis'],
      publications: 31,
      citations: 743,
      hIndex: 14,
      recentPapers: [
        'Optimization Algorithms for Large-Scale Problems',
        'Numerical Methods for Differential Equations',
        'Graph Theory Applications in Network Analysis'
      ],
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
    },
    {
      id: 5,
      name: 'Dr. Lisa Wang',
      title: 'Assistant Professor of Chemistry',
      department: 'Chemistry',
      email: 'l.wang@university.edu',
      office: 'Chemistry Building, Room 203',
      specializations: ['Organic Chemistry', 'Catalysis', 'Green Chemistry'],
      publications: 28,
      citations: 654,
      hIndex: 12,
      recentPapers: [
        'Sustainable Catalysis for Industrial Applications',
        'Novel Organic Synthesis Methods',
        'Environmental Chemistry Solutions'
      ],
      avatar: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=150&h=150&fit=crop&crop=face'
    },
    {
      id: 6,
      name: 'Dr. James Thompson',
      title: 'Professor of Engineering',
      department: 'Engineering',
      email: 'j.thompson@university.edu',
      office: 'Engineering Building, Room 501',
      specializations: ['Mechanical Engineering', 'Robotics', 'Automation'],
      publications: 45,
      citations: 1089,
      hIndex: 17,
      recentPapers: [
        'Advanced Robotics for Manufacturing',
        'Autonomous Systems Design',
        'Smart Materials in Engineering'
      ],
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face'
    }
  ];

  const departments = ['all', 'Computer Science', 'Physics', 'Biology', 'Mathematics', 'Chemistry', 'Engineering'];

  const filteredFaculty = facultyMembers.filter(faculty => {
    const matchesSearch = faculty.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faculty.specializations.some(spec => spec.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesDepartment = selectedDepartment === 'all' || faculty.department === selectedDepartment;
    return matchesSearch && matchesDepartment;
  });

  const sortedFaculty = [...filteredFaculty].sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.name.localeCompare(b.name);
      case 'publications':
        return b.publications - a.publications;
      case 'citations':
        return b.citations - a.citations;
      case 'hIndex':
        return b.hIndex - a.hIndex;
      default:
        return 0;
    }
  });

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Faculty Directory</h1>
          <p className="text-muted-foreground">
            Explore our distinguished faculty members and their research contributions
          </p>
        </div>

        {/* Filters */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search faculty or specializations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                <SelectTrigger>
                  <SelectValue placeholder="Department" />
                </SelectTrigger>
                <SelectContent>
                  {departments.map(dept => (
                    <SelectItem key={dept} value={dept}>
                      {dept === 'all' ? 'All Departments' : dept}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger>
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="name">Name</SelectItem>
                  <SelectItem value="publications">Publications</SelectItem>
                  <SelectItem value="citations">Citations</SelectItem>
                  <SelectItem value="hIndex">H-Index</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" className="flex items-center gap-2">
                <Filter className="h-4 w-4" />
                Advanced Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Faculty Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedFaculty.map((faculty) => (
            <Card key={faculty.id} className="hover:shadow-lg transition-all duration-300 group">
              <CardHeader className="pb-4">
                <div className="flex items-start gap-4">
                  <ImageWithFallback
                    src={faculty.avatar}
                    alt={faculty.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <CardTitle className="text-lg mb-1">{faculty.name}</CardTitle>
                    <CardDescription className="text-sm mb-2">{faculty.title}</CardDescription>
                    <Badge variant="secondary" className="text-xs">
                      {faculty.department}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Contact Info */}
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Mail className="h-4 w-4" />
                    <span className="truncate">{faculty.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span className="truncate">{faculty.office}</span>
                  </div>
                </div>

                {/* Specializations */}
                <div>
                  <h4 className="text-sm font-medium mb-2">Research Areas</h4>
                  <div className="flex flex-wrap gap-1">
                    {faculty.specializations.map((spec, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {spec}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 pt-2 border-t border-border">
                  <div className="text-center">
                    <div className="text-lg font-semibold text-foreground">{faculty.publications}</div>
                    <div className="text-xs text-muted-foreground">Publications</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-foreground">{faculty.citations}</div>
                    <div className="text-xs text-muted-foreground">Citations</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-foreground">{faculty.hIndex}</div>
                    <div className="text-xs text-muted-foreground">H-Index</div>
                  </div>
                </div>

                {/* Recent Papers */}
                <div>
                  <h4 className="text-sm font-medium mb-2">Recent Publications</h4>
                  <div className="space-y-1">
                    {faculty.recentPapers.slice(0, 2).map((paper, index) => (
                      <div key={index} className="text-xs text-muted-foreground truncate">
                        • {paper}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-2">
                  <Button size="sm" className="flex-1">
                    View Profile
                  </Button>
                  <Button size="sm" variant="outline">
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {sortedFaculty.length === 0 && (
          <div className="text-center py-12">
            <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No faculty found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search criteria or filters.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
