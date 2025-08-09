'use client';

import { useState } from 'react';
import { Wand2 } from 'lucide-react';
import { suggestNextActionForOffender } from '@/ai/flows/suggest-action';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Skeleton } from './ui/skeleton';
import { useToast } from '@/hooks/use-toast';

type AIRecommendationProps = {
  offenderHistory: string;
  currentStatus: string;
  caseDetails: string;
};

type Suggestion = {
    suggestedAction: string;
    reasoning: string;
}

export default function AiRecommendation({ offenderHistory, currentStatus, caseDetails }: AIRecommendationProps) {
  const [suggestion, setSuggestion] = useState<Suggestion | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleGetRecommendation = async () => {
    setLoading(true);
    setSuggestion(null);
    try {
      const result = await suggestNextActionForOffender({
        offenderHistory,
        currentStatus,
        caseDetails,
      });
      setSuggestion(result);
    } catch (error) {
      console.error('AI recommendation failed:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to get AI recommendation. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Action Recommendation</CardTitle>
        <CardDescription>
          Get an AI-powered suggestion for the next action.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <Button onClick={handleGetRecommendation} disabled={loading}>
          <Wand2 className="mr-2 h-4 w-4" />
          {loading ? 'Generating...' : 'Get Suggestion'}
        </Button>
        {loading && (
            <div className="space-y-4">
                <Skeleton className="h-6 w-1/2" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
            </div>
        )}
        {suggestion && (
          <Alert>
            <AlertTitle className="font-semibold">{suggestion.suggestedAction}</AlertTitle>
            <AlertDescription className="mt-2">
              <p className="font-medium text-foreground">Reasoning:</p>
              {suggestion.reasoning}
            </AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}
