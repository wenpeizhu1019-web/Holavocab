import { Button } from "@/components/ui/button";
import { Volume2 } from "lucide-react";
import { useState, useCallback, useEffect } from "react";
import { cn } from "@/lib/utils";

interface VocabularyWordProps {
  word: string;
  autoPlay?: boolean;
  className?: string;
}

export default function VocabularyWord({ word, autoPlay = false, className }: VocabularyWordProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  const playAudio = useCallback(() => {
    if ('speechSynthesis' in window) {
      setIsPlaying(true);
      
      // Stop any existing speech
      speechSynthesis.cancel();
      
      const utterance = new SpeechSynthesisUtterance(word);
      utterance.lang = 'es-ES'; // Spanish
      utterance.rate = 0.8; // Slightly slower for learning
      
      utterance.onend = () => {
        setIsPlaying(false);
      };
      
      speechSynthesis.speak(utterance);
      console.log('Playing audio for:', word);
    } else {
      console.log('Speech synthesis not supported');
    }
  }, [word]);

  // Auto-play on mount if enabled
  useEffect(() => {
    if (autoPlay) {
      const timer = setTimeout(playAudio, 500); // Small delay
      return () => clearTimeout(timer);
    }
  }, [autoPlay, playAudio]);

  return (
    <div className={cn("text-center space-y-4", className)}>
      <h2 
        className="text-4xl font-bold text-foreground"
        data-testid="vocabulary-word"
      >
        {word}
      </h2>
      
      <Button
        onClick={playAudio}
        variant="outline"
        size="lg"
        className="hover-elevate active-elevate-2"
        disabled={isPlaying}
        data-testid="button-play-audio"
      >
        <Volume2 className={cn("h-5 w-5 mr-2", isPlaying && "animate-pulse")} />
        {isPlaying ? "Playing..." : "Listen"}
      </Button>
    </div>
  );
}