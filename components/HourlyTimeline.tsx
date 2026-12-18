"use client";

import { useState } from "react";
import type { HourlyWeatherPoint } from "@/lib/weather-schema";

interface HourlyTimelineProps {
  past24h: HourlyWeatherPoint[];
  next24h: HourlyWeatherPoint[];
}

type TimelineTab = "past24h" | "next24h";

export function HourlyTimeline({ past24h, next24h }: HourlyTimelineProps) {
  const [activeTab, setActiveTab] = useState<TimelineTab>("next24h");

  // Suy ra danh sách cần hiển thị trực tiếp từ props + state, không dùng useEffect
  const hours = activeTab === "past24h" ? past24h : next24h;

  return (
    <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-base font-semibold text-zinc-900">
          Diễn biến theo giờ
        </h3>

        <div className="flex rounded-lg bg-zinc-100 p-1">
          <button
            type="button"
            onClick={() => setActiveTab("past24h")}
            className={`rounded-md px-3 py-1.5 text-sm font-medium transition ${
              activeTab === "past24h"
                ? "bg-white text-zinc-900 shadow-sm"
                : "text-zinc-600 hover:text-zinc-900"
            }`}
          >
            24 giờ trước ({past24h.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("next24h")}
            className={`rounded-md px-3 py-1.5 text-sm font-medium transition ${
              activeTab === "next24h"
                ? "bg-white text-zinc-900 shadow-sm"
                : "text-zinc-600 hover:text-zinc-900"
            }`}
          >
            24 giờ tới ({next24h.length})
          </button>
        </div>
      </div>

      {hours.length === 0 ? (
        <p className="mt-4 text-sm text-zinc-500">
          Không có dữ liệu theo giờ cho khoảng thời gian này.
        </p>
      ) : (
        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {hours.map((hour) => (
            <div
              key={hour.epoch}
              className="flex items-center justify-between rounded-lg border border-zinc-100 bg-zinc-50 px-3 py-2 text-sm"
            >
              <div>
                <p className="font-medium text-zinc-900">{hour.time}</p>
                <p className="text-xs text-zinc-500">{hour.conditions}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-zinc-900">{hour.temp}°C</p>
                <p className="text-xs text-zinc-500">
                  Mưa {hour.precipprob}% · Gió {hour.windspeed} km/h
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}