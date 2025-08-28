import React, { useState } from 'react';
import { Search, Filter, Download, Eye, Heart, MessageSquare, Upload } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';

const PreviousPapers: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTerm, setSelectedTerm] = useState('');
  const [selectedStream, setSelectedStream] = useState('');
  const [selectedYear, setSelectedYear] = useState('');

  // Sample papers data - in a real app, this would come from Firebase
  const papers = [
    {
      id: '1',
      title: 'Data Structures & Algorithms',
      subjectCode: '22516',
      term: 'Winter 2024',
      stream: 'Computer',
      year: '2nd',
      downloadCount: 247,
      commentCount: 12,
      isBookmarked: false,
    },
    {
      id: '2',
      title: 'Web Programming',
      subjectCode: '22518',
      term: 'Summer 2024',
      stream: 'Computer',
      year: '2nd',
      downloadCount: 189,
      commentCount: 8,
      isBookmarked: true,
    },
    {
      id: '3',
      title: 'Database Management',
      subjectCode: '22515',
      term: 'Winter 2024',
      stream: 'Computer',
      year: '2nd',
      downloadCount: 321,
      commentCount: 15,
      isBookmarked: false,
    },
  ];

  const filteredPapers = papers.filter(paper => {
    const matchesSearch = paper.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         paper.subjectCode.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTerm = !selectedTerm || paper.term === selectedTerm;
    const matchesStream = !selectedStream || paper.stream === selectedStream;
    const matchesYear = !selectedYear || paper.year === selectedYear;
    
    return matchesSearch && matchesTerm && matchesStream && matchesYear;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold" data-testid="page-title">Previous Year Papers</h2>
        <Button data-testid="button-upload-paper">
          <Upload className="w-4 h-4 mr-2" />
          Upload Paper
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Subject name or code..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                  data-testid="input-search-papers"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Term</label>
              <Select value={selectedTerm} onValueChange={setSelectedTerm}>
                <SelectTrigger data-testid="select-term">
                  <SelectValue placeholder="All Terms" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All Terms</SelectItem>
                  <SelectItem value="Winter 2024">Winter 2024</SelectItem>
                  <SelectItem value="Summer 2024">Summer 2024</SelectItem>
                  <SelectItem value="Winter 2023">Winter 2023</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Stream</label>
              <Select value={selectedStream} onValueChange={setSelectedStream}>
                <SelectTrigger data-testid="select-stream">
                  <SelectValue placeholder="All Streams" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All Streams</SelectItem>
                  <SelectItem value="Computer">Computer</SelectItem>
                  <SelectItem value="Civil">Civil</SelectItem>
                  <SelectItem value="Mechanical">Mechanical</SelectItem>
                  <SelectItem value="ENTC">ENTC</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Year</label>
              <Select value={selectedYear} onValueChange={setSelectedYear}>
                <SelectTrigger data-testid="select-year">
                  <SelectValue placeholder="All Years" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All Years</SelectItem>
                  <SelectItem value="1st">1st Year</SelectItem>
                  <SelectItem value="2nd">2nd Year</SelectItem>
                  <SelectItem value="3rd">3rd Year</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Papers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="papers-grid">
        {filteredPapers.map((paper) => (
          <Card key={paper.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg" data-testid={`paper-title-${paper.id}`}>
                    {paper.title}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground" data-testid={`paper-details-${paper.id}`}>
                    {paper.subjectCode} • {paper.term}
                  </p>
                  <div className="flex gap-2 mt-2">
                    <Badge variant="secondary">{paper.stream}</Badge>
                    <Badge variant="outline">{paper.year} Year</Badge>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className={paper.isBookmarked ? "text-destructive" : "text-muted-foreground hover:text-destructive"}
                  data-testid={`button-bookmark-${paper.id}`}
                >
                  <Heart className="w-4 h-4" fill={paper.isBookmarked ? "currentColor" : "none"} />
                </Button>
              </div>
            </CardHeader>
            
            <CardContent>
              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                <span className="flex items-center gap-1" data-testid={`paper-downloads-${paper.id}`}>
                  <Download className="w-4 h-4" />
                  {paper.downloadCount} downloads
                </span>
                <span className="flex items-center gap-1" data-testid={`paper-comments-${paper.id}`}>
                  <MessageSquare className="w-4 h-4" />
                  {paper.commentCount} comments
                </span>
              </div>
              
              <div className="flex gap-2">
                <Button className="flex-1" data-testid={`button-download-${paper.id}`}>
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
                <Button variant="outline" size="icon" data-testid={`button-preview-${paper.id}`}>
                  <Eye className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredPapers.length === 0 && (
        <div className="text-center py-12" data-testid="no-papers-message">
          <div className="w-12 h-12 text-muted-foreground mx-auto mb-4 flex items-center justify-center">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h3 className="text-lg font-medium mb-2">No papers found</h3>
          <p className="text-muted-foreground">Try adjusting your search criteria</p>
        </div>
      )}
    </div>
  );
};

export default PreviousPapers;
