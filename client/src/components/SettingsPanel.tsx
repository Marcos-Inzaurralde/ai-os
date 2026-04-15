import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { useState } from "react";
import { Settings } from "lucide-react";

interface SettingsPanelProps {
  model: string;
  temperature: number;
  maxTokens: number;
  onModelChange: (model: string) => void;
  onTemperatureChange: (temp: number) => void;
  onMaxTokensChange: (tokens: number) => void;
  onSave: () => void;
  isLoading?: boolean;
}

const AVAILABLE_MODELS = [
  { value: "openai/gpt-3.5-turbo", label: "GPT-3.5 Turbo" },
  { value: "openai/gpt-4", label: "GPT-4" },
  { value: "anthropic/claude-3-opus", label: "Claude 3 Opus" },
  { value: "mistralai/mistral-7b-instruct", label: "Mistral 7B" },
  { value: "meta-llama/llama-2-70b-chat", label: "Llama 2 70B" },
];

export function SettingsPanel({
  model,
  temperature,
  maxTokens,
  onModelChange,
  onTemperatureChange,
  onMaxTokensChange,
  onSave,
  isLoading = false,
}: SettingsPanelProps) {
  const [isOpen, setIsOpen] = useState(false);

  if (!isOpen) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        className="btn-neon-cyan gap-2"
      >
        <Settings size={18} />
        Settings
      </Button>
    );
  }

  return (
    <Card className="card-neon p-6 space-y-6 w-full max-w-md">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-cyan-400">AI Settings</h3>
        <button
          onClick={() => setIsOpen(false)}
          className="text-muted-foreground hover:text-foreground"
        >
          ✕
        </button>
      </div>

      {/* Model Selection */}
      <div className="space-y-2">
        <Label className="text-foreground">Model</Label>
        <select
          value={model}
          onChange={(e) => onModelChange(e.target.value)}
          className="input-terminal w-full"
        >
          {AVAILABLE_MODELS.map((m) => (
            <option key={m.value} value={m.value}>
              {m.label}
            </option>
          ))}
        </select>
      </div>

      {/* Temperature */}
      <div className="space-y-2">
        <Label className="text-foreground">
          Temperature: {temperature.toFixed(2)}
        </Label>
        <Slider
          value={[temperature]}
          onValueChange={(val) => onTemperatureChange(val[0])}
          min={0}
          max={2}
          step={0.1}
          className="w-full"
        />
        <p className="text-xs text-muted-foreground">
          Lower = more focused, Higher = more creative
        </p>
      </div>

      {/* Max Tokens */}
      <div className="space-y-2">
        <Label className="text-foreground">Max Tokens</Label>
        <Input
          type="number"
          value={maxTokens}
          onChange={(e) => onMaxTokensChange(parseInt(e.target.value))}
          min={1}
          max={4096}
          className="input-terminal"
        />
      </div>

      {/* Actions */}
      <div className="flex gap-2 pt-4">
        <Button
          onClick={() => setIsOpen(false)}
          className="btn-neon-magenta flex-1"
          disabled={isLoading}
        >
          Close
        </Button>
        <Button
          onClick={onSave}
          className="btn-neon-cyan flex-1"
          disabled={isLoading}
        >
          {isLoading ? "Saving..." : "Save"}
        </Button>
      </div>
    </Card>
  );
}
