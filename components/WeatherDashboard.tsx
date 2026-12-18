"use client";

import { useState } from "react";
import type { WeatherData } from "@/lib/weather-schema";
import { RefreshButton } from "@/components/RefreshButton";
import { SearchForm } from "@/components/SearchForm";
import {
  WeatherContent,
  type WeatherStatus,
} from "@/components/WeatherContent";

interface ApiResponse {
  data?: WeatherData | null;
  error?: string;
}

export function WeatherDashboard() {
  const [location, setLocation] = useState<string>("");
  const [status, setStatus] = useState<WeatherStatus>("empty");
  const [data, setData] = useState<WeatherData | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function fetchWeather(targetLocation: string) {
    setLocation(targetLocation);
    setStatus("loading");
    setErrorMessage(null);

    try {
      const response = await fetch(
        `/api/weather?location=${encodeURIComponent(targetLocation)}`
      );
      const result: ApiResponse = await response.json();

      if (!response.ok) {
        setData(null);
        setErrorMessage(result.error ?? "Không thể tải dữ liệu thời tiết.");
        setStatus("error");
        return;
      }

      if (!result.data) {
        setData(null);
        setStatus("empty");
        return;
      }

      setData(result.data);
      setStatus("success");
    } catch {
      setData(null);
      setErrorMessage("Mất kết nối mạng. Vui lòng thử lại.");
      setStatus("error");
    }
  }

  function handleRefresh() {
    if (!location) return;
    void fetchWeather(location);
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col gap-6 px-4 py-10">
      <header className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Weather Web App</h1>
        <RefreshButton
          onRefresh={handleRefresh}
          disabled={!location || status === "loading"}
        />
      </header>

      <SearchForm onSearch={fetchWeather} isLoading={status === "loading"} />

      <WeatherContent
        status={status}
        data={data}
        errorMessage={errorMessage}
      />
    </main>
  );
}