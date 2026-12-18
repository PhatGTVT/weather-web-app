import type { WeatherData } from "@/lib/weather-schema";
import { HourlyTimeline } from "@/components/HourlyTimeline";

export type WeatherStatus = "empty" | "loading" | "error" | "success";

interface WeatherContentProps {
  status: WeatherStatus;
  data: WeatherData | null;
  errorMessage: string | null;
}

export function WeatherContent({
  status,
  data,
  errorMessage,
}: WeatherContentProps) {
  if (status === "loading") {
    return (
      <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-6 text-center text-sm text-zinc-600">
        Đang tải dữ liệu thời tiết...
      </div>
    );
  }

  if (status === "error") {
    return (
      <div
        role="alert"
        className="rounded-xl border border-red-200 bg-red-50 p-6 text-center text-sm text-red-700"
      >
        {errorMessage ?? "Đã xảy ra lỗi khi tải dữ liệu."}
      </div>
    );
  }

  if (status === "empty" || !data) {
    return (
      <div className="rounded-xl border border-dashed border-zinc-300 p-8 text-center text-sm text-zinc-500">
        Chưa có dữ liệu. Hãy nhập tên một địa điểm phía trên để xem thời tiết.
      </div>
    );
  }

  const { current, resolvedAddress } = data;

  return (
    <div className="flex flex-col gap-6">
      <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-zinc-900">{resolvedAddress}</h2>
        <p className="mt-1 text-sm text-zinc-500">Cập nhật lúc {current.time}</p>

        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-lg bg-zinc-50 p-3">
            <p className="text-xs text-zinc-500">Nhiệt độ</p>
            <p className="mt-1 text-xl font-bold text-zinc-900">{current.temp}°C</p>
          </div>
          <div className="rounded-lg bg-zinc-50 p-3">
            <p className="text-xs text-zinc-500">Tốc độ gió</p>
            <p className="mt-1 text-xl font-bold text-zinc-900">
              {current.windspeed} km/h
            </p>
          </div>
          <div className="rounded-lg bg-zinc-50 p-3">
            <p className="text-xs text-zinc-500">Khả năng mưa</p>
            <p className="mt-1 text-xl font-bold text-zinc-900">
              {current.precipprob}%
            </p>
          </div>
          <div className="rounded-lg bg-zinc-50 p-3">
            <p className="text-xs text-zinc-500">Trạng thái</p>
            <p className="mt-1 text-base font-semibold text-zinc-900">
              {current.conditions}
            </p>
          </div>
        </div>
      </section>
      
      <HourlyTimeline past24h={data.past24h} next24h={data.next24h} />
    </div>
  );
}