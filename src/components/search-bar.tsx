"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

type Props = {
  compact?: boolean;
  defaultValue?: string;
};

export function SearchBar({ compact, defaultValue }: Props) {
  const router = useRouter();
  const [q, setQ] = useState(defaultValue ?? "");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const value = q.trim();
    if (!value) return;
    router.push(`/sok?q=${encodeURIComponent(value)}`);
  }

  if (compact) {
    return (
      <form onSubmit={onSubmit} className="flex w-full max-w-xl gap-2">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Beteckning, adress eller kommun…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="pl-9"
            aria-label="Sök fastighet"
          />
        </div>
        <Button type="submit" size="sm">
          Sök
        </Button>
      </form>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="mx-auto flex w-full max-w-2xl flex-col gap-2 sm:flex-row"
    >
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          placeholder="t.ex. Gamla stan 1:25 eller Drottninggatan 12, Stockholm"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="h-14 pl-12 text-base"
          aria-label="Sök fastighet"
          autoFocus
        />
      </div>
      <Button type="submit" size="lg" className="h-14 px-8 text-base">
        Sök
      </Button>
    </form>
  );
}
