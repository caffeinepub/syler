import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2, Download, AlertTriangle, Sparkles } from 'lucide-react';
import { checkPromptSafety } from '@/lib/safety/imagePromptSafety';
import { generateImage } from '@/lib/imageGeneration/localImageGenerator';

export default function ImageGeneratorPanel() {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [refusalMessage, setRefusalMessage] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setRefusalMessage(null);
    setGeneratedImage(null);

    // Check prompt safety
    const safetyCheck = checkPromptSafety(prompt);
    if (!safetyCheck.isSafe) {
      setRefusalMessage(safetyCheck.reason);
      return;
    }

    setIsGenerating(true);
    try {
      // Generate image locally
      const imageDataUrl = await generateImage(prompt);
      setGeneratedImage(imageDataUrl);
    } catch (error) {
      setRefusalMessage('Failed to generate image. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = () => {
    if (!generatedImage) return;

    const link = document.createElement('a');
    link.href = generatedImage;
    link.download = `syler-generated-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Card className="w-full max-w-4xl mx-auto shadow-lg">
      <CardHeader className="border-b border-border">
        <CardTitle className="text-xl flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-primary" />
          Image Generator
        </CardTitle>
        <CardDescription>
          Describe what you'd like to see, and SYLER will create it for you. All content must follow safety guidelines.
        </CardDescription>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        {/* Prompt Input */}
        <div className="space-y-2">
          <label htmlFor="prompt" className="text-sm font-medium">
            Image Description
          </label>
          <Textarea
            id="prompt"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe the image you want to generate... (e.g., 'A peaceful mountain landscape at sunset')"
            className="min-h-[100px] resize-none"
            disabled={isGenerating}
          />
        </div>

        {/* Generate Button */}
        <Button
          onClick={handleGenerate}
          disabled={!prompt.trim() || isGenerating}
          className="w-full md:w-auto"
          size="lg"
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 mr-2" />
              Generate Image
            </>
          )}
        </Button>

        {/* Refusal Message */}
        {refusalMessage && (
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription className="ml-2">
              <strong>Cannot generate:</strong> {refusalMessage}
            </AlertDescription>
          </Alert>
        )}

        {/* Generated Image */}
        {generatedImage && (
          <div className="space-y-4">
            <div className="border border-border rounded-lg overflow-hidden bg-muted/30">
              <img
                src={generatedImage}
                alt="Generated artwork"
                className="w-full h-auto max-h-[500px] object-contain"
              />
            </div>
            <Button onClick={handleDownload} variant="outline" className="w-full md:w-auto">
              <Download className="w-4 h-4 mr-2" />
              Download Image
            </Button>
          </div>
        )}

        {/* Info Message */}
        {!generatedImage && !refusalMessage && !isGenerating && (
          <Alert className="bg-accent/10 border-accent/30">
            <AlertDescription className="text-sm text-muted-foreground">
              💡 Tip: Be descriptive! Include details about colors, mood, style, and composition for better results.
            </AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}

