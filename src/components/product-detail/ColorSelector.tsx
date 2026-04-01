"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ColorSelectorProps {
  colors: string[];
  selected: string;
  onChange: (color: string) => void;
}

const COLOR_NAMES: Record<string, string> = {
  "#1A1A1A": "Black",
  "#05668D": "Blue",
  "#BFD200": "Lime",
  "#F5F5F5": "White",
  "#8B4513": "Brown",
};

function colorName(hex: string) {
  return COLOR_NAMES[hex.toUpperCase()] ?? hex;
}

export default function ColorSelector({
  colors,
  selected,
  onChange,
}: ColorSelectorProps) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm font-medium">
        Color: <span className="font-bold uppercase">{colorName(selected)}</span>
      </p>
      <div className="flex gap-3">
        {colors.map((color) => (
          <motion.button
            key={color}
            whileTap={{ scale: 0.9 }}
            onClick={() => onChange(color)}
            style={{ backgroundColor: color }}
            className={cn(
              "h-8 w-8 rounded-full border border-foreground/10 transition-shadow",
              selected === color && "ring-2 ring-foreground ring-offset-2",
            )}
            aria-label={`Select ${colorName(color)}`}
          />
        ))}
      </div>
    </div>
  );
}
