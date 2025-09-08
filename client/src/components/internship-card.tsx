import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "../lib/queryClient";
import { Heart, MapPin, Clock, DollarSign, Building } from "lucide-react";

interface Internship {
  id: string;
  title: string;
  company: string;
  description?: string;
  location?: string;
  workMode?: string;
  duration?: string;
  stipend?: string;
  skills?: string[];
  category?: string;
  matchScore?: number;
}

interface InternshipCardProps {
  internship: Internship;
  showMatchScore?: boolean;
}

export function InternshipCard({ internship, showMatchScore = false }: InternshipCardProps) {
  const { toast } = useToast();
  const [isSaved, setIsSaved] = useState(false);
  const [hasApplied, setHasApplied] = useState(false);

  // Check if internship is saved
  useQuery({
    queryKey: ['/api/saved-internships'],
    queryFn: async () => {
      const response = await fetch('/api/saved-internships', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('internmatch_token')}`
        }
      });
      if (!response.ok) throw new Error('Failed to fetch saved internships');
      const saved = await response.json();
      setIsSaved(saved.some((s: any) => s.internshipId === internship.id));
      return saved;
    },
  });

  // Check if already applied
  useQuery({
    queryKey: ['/api/applied-internships'],
    queryFn: async () => {
      const response = await fetch('/api/applied-internships', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('internmatch_token')}`
        }
      });
      if (!response.ok) throw new Error('Failed to fetch applied internships');
      const applied = await response.json();
      setHasApplied(applied.some((a: any) => a.internshipId === internship.id));
      return applied;
    },
  });

  const saveMutation = useMutation({
    mutationFn: async () => {
      if (isSaved) {
        const response = await apiRequest('DELETE', `/api/saved-internships/${internship.id}`);
        return response.json();
      } else {
        const response = await apiRequest('POST', '/api/saved-internships', {
          internshipId: internship.id
        });
        return response.json();
      }
    },
    onSuccess: () => {
      setIsSaved(!isSaved);
      queryClient.invalidateQueries({ queryKey: ['/api/saved-internships'] });
      toast({
        title: isSaved ? "Removed from saved" : "Saved successfully",
        description: isSaved 
          ? "Internship removed from your saved list" 
          : "Internship added to your saved list",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to update saved status",
        variant: "destructive",
      });
    },
  });

  const applyMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest('POST', '/api/applied-internships', {
        internshipId: internship.id
      });
      return response.json();
    },
    onSuccess: () => {
      setHasApplied(true);
      queryClient.invalidateQueries({ queryKey: ['/api/applied-internships'] });
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard/stats'] });
      toast({
        title: "Application submitted",
        description: "Your application has been submitted successfully!",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to submit application",
        variant: "destructive",
      });
    },
  });

  return (
    <Card className="hover:shadow-lg transition-shadow duration-300" data-testid={`card-internship-${internship.id}`}>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg font-semibold text-card-foreground">
              {internship.title}
            </CardTitle>
            <div className="flex items-center space-x-2 mt-1">
              <Building className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">{internship.company}</span>
            </div>
          </div>
          {showMatchScore && internship.matchScore && (
            <Badge variant="secondary" className="ml-2">
              {internship.matchScore}% Match
            </Badge>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        {internship.description && (
          <p className="text-sm text-muted-foreground line-clamp-2">
            {internship.description}
          </p>
        )}

        <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
          {internship.location && (
            <div className="flex items-center space-x-1">
              <MapPin className="w-3 h-3" />
              <span>{internship.location}</span>
            </div>
          )}
          {internship.workMode && (
            <Badge variant="outline" className="text-xs">
              {internship.workMode}
            </Badge>
          )}
          {internship.duration && (
            <div className="flex items-center space-x-1">
              <Clock className="w-3 h-3" />
              <span>{internship.duration}</span>
            </div>
          )}
          {internship.stipend && (
            <div className="flex items-center space-x-1">
              <DollarSign className="w-3 h-3" />
              <span>{internship.stipend}</span>
            </div>
          )}
        </div>

        {internship.skills && internship.skills.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {internship.skills.slice(0, 3).map((skill, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {skill}
              </Badge>
            ))}
            {internship.skills.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{internship.skills.length - 3} more
              </Badge>
            )}
          </div>
        )}
      </CardContent>

      <CardFooter className="flex justify-between">
        <Button
          variant="outline"
          size="sm"
          onClick={() => saveMutation.mutate()}
          disabled={saveMutation.isPending}
          data-testid={`button-save-${internship.id}`}
        >
          <Heart className={`w-4 h-4 mr-2 ${isSaved ? 'fill-current text-red-500' : ''}`} />
          {isSaved ? 'Saved' : 'Save'}
        </Button>
        
        <Button
          size="sm"
          onClick={() => applyMutation.mutate()}
          disabled={applyMutation.isPending || hasApplied}
          data-testid={`button-apply-${internship.id}`}
        >
          {hasApplied ? 'Applied' : 'Apply'}
        </Button>
      </CardFooter>
    </Card>
  );
}
