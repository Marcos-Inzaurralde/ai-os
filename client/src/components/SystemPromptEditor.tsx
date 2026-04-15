import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";

interface SystemPromptEditorProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentPrompt: string;
  onSave: (prompt: string) => void;
  isLoading?: boolean;
}

export function SystemPromptEditor({
  open,
  onOpenChange,
  currentPrompt,
  onSave,
  isLoading = false,
}: SystemPromptEditorProps) {
  const [prompt, setPrompt] = useState(currentPrompt);

  const handleSave = () => {
    onSave(prompt);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] bg-background border-2 border-cyan-500/30">
        <DialogHeader>
          <DialogTitle className="text-cyan-400">Edit System Prompt</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <Textarea
            placeholder="Enter system prompt..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="input-terminal min-h-[200px]"
          />
        </div>
        <DialogFooter>
          <Button
            onClick={() => onOpenChange(false)}
            className="btn-neon-magenta"
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            className="btn-neon-cyan"
            disabled={isLoading}
          >
            {isLoading ? "Saving..." : "Save"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
