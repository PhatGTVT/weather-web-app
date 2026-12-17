"use client";

import { useState, type FormEvent } from "react";
import { locationSchema } from "@/lib/weather-schema";

interface SearchFormProps {
  onSearch: (location: string) => void;
  isLoading: boolean;
}

export function SearchForm({ onSearch, isLoading }: SearchFormProps) {
  const [inputValue, setInputValue] = useState("");
  const [validationError, setValidationError] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const parsed = locationSchema.safeParse(inputValue);
    if (!parsed.success) {
      setValidationError(
        parsed.error.issues[0]?.message ?? "Địa điểm không hợp lệ"
      );
      return;
    }

    setValidationError(null);
    onSearch(parsed.data);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2">
      <div className="flex gap-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => {
            setInputValue(e.target.value);
            if (validationError) setValidationError(null);
          }}
          placeholder="Nhập tên thành phố (vd: Hanoi, Tokyo)..."
          aria-label="Địa điểm"
          className="flex-1 rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
        />
        <button
          type="submit"
          disabled={isLoading}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {isLoading ? "Đang tìm..." : "Tìm kiếm"}
        </button>
      </div>

      {validationError && (
        <p role="alert" className="text-sm text-red-600">
          {validationError}
        </p>
      )}
    </form>
  );
}