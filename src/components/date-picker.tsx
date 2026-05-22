"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

interface DatePickerProps {
  onSelect: (date: string) => void;
}

export function DatePicker({ onSelect }: DatePickerProps) {
  const [value, setValue] = useState("");

  const today = new Date().toISOString().split("T")[0];
  const minDate = "1995-06-16";

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (value) onSelect(value);
  }

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2">
      <input
        type="date"
        value={value}
        min={minDate}
        max={today}
        onChange={(e) => setValue(e.target.value)}
        className="h-9 rounded-md border border-input bg-white px-3 py-1 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-[#5e6ad2]/50 focus:border-[#5e6ad2] transition-colors"
        aria-label="Select date"
      />
      <Button
        type="submit"
        size="sm"
        disabled={!value}
        className="bg-[#5e6ad2] hover:bg-[#4b57c4] text-white"
      >
        Go
      </Button>
    </form>
  );
}
