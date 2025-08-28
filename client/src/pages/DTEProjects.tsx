import React, { useState, useEffect } from 'react';
import { Filter, ShoppingCart } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { useCart } from '@/contexts/CartContext';
import projectsData from '@/data/projects.json';

const DTEProjects: React.FC = () => {
  const [sortBy, setSortBy] = useState('');
  const [selectedTag, setSelectedTag] = useState('');
  const [selectedProjects, setSelectedProjects] = useState<Set<string>>(new Set());
  const { cart, addToCart, removeFromCart } = useCart();

  // Get unique tags from projects
  const allTags = Array.from(new Set(projectsData.flatMap(project => project.tags)));

  const filteredProjects = projectsData
    .filter(project => !selectedTag || project.tags.includes(selectedTag))
    .sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'name':
          return a.title.localeCompare(b.title);
        default:
          return 0;
      }
    });

  const handleProjectToggle = (project: any, checked: boolean) => {
    if (checked) {
      setSelectedProjects(prev => new Set(Array.from(prev).concat(project.id)));
      addToCart({
        id: project.id,
        name: project.title,
        price: project.price,
      });
    } else {
      setSelectedProjects(prev => {
        const newSet = new Set(prev);
        newSet.delete(project.id);
        return newSet;
      });
      removeFromCart(project.id);
    }
  };

  // Sync with cart context
  useEffect(() => {
    const cartIds = new Set(cart.map(item => item.id));
    setSelectedProjects(cartIds);
  }, [cart]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold" data-testid="page-title">DTE Electronic Projects</h2>
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-48" data-testid="select-sort">
            <SelectValue placeholder="Sort by Price" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">Default</SelectItem>
            <SelectItem value="price-low">Price: Low to High</SelectItem>
            <SelectItem value="price-high">Price: High to Low</SelectItem>
            <SelectItem value="name">Name: A to Z</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Project Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-wrap gap-2 items-center">
            <span className="text-sm font-medium mr-4">Filter by tags:</span>
            <Button
              variant={selectedTag === '' ? 'default' : 'secondary'}
              size="sm"
              onClick={() => setSelectedTag('')}
              data-testid="filter-all"
            >
              All
            </Button>
            {allTags.map((tag) => (
              <Button
                key={tag}
                variant={selectedTag === tag ? 'default' : 'secondary'}
                size="sm"
                onClick={() => setSelectedTag(selectedTag === tag ? '' : tag)}
                data-testid={`filter-${tag.toLowerCase()}`}
              >
                {tag}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="projects-grid">
        {filteredProjects.map((project) => (
          <Card key={project.id} className="hover:shadow-lg transition-shadow">
            <div className="aspect-video bg-muted rounded-t-lg overflow-hidden">
              <img
                src={project.imageUrl}
                alt={project.title}
                className="w-full h-full object-cover"
                data-testid={`project-image-${project.id}`}
              />
            </div>
            <CardHeader>
              <div className="flex items-start justify-between">
                <CardTitle className="text-lg" data-testid={`project-title-${project.id}`}>
                  {project.title}
                </CardTitle>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold text-primary" data-testid={`project-price-${project.id}`}>
                    ₹{project.price}
                  </span>
                  <Checkbox
                    checked={selectedProjects.has(project.id)}
                    onCheckedChange={(checked) => handleProjectToggle(project, checked as boolean)}
                    data-testid={`checkbox-project-${project.id}`}
                  />
                </div>
              </div>
              
              <p className="text-sm text-muted-foreground" data-testid={`project-description-${project.id}`}>
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-1 mt-2">
                {project.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardHeader>
            
            <CardContent>
              <div className="text-sm text-muted-foreground space-y-1">
                <p data-testid={`project-components-${project.id}`}>
                  <strong>Components:</strong> {project.components}
                </p>
                <p data-testid={`project-team-${project.id}`}>
                  <strong>Team:</strong> Group {project.groupNumber} ({project.teamMembers.length} members)
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-12" data-testid="no-projects-message">
          <ShoppingCart className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">No projects found</h3>
          <p className="text-muted-foreground">Try adjusting your filters</p>
        </div>
      )}
    </div>
  );
};

export default DTEProjects;
