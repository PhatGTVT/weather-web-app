import { NextRequest, NextResponse } from "next/server";
import {
  locationSchema,
  type HourlyWeatherPoint,
  type WeatherData,
} from "@/lib/weather-schema";

interface VisualCrossingHour {
  datetime: string;
  datetimeEpoch: number;
  temp: number;
  windspeed: number;
  precipprob: number;
  conditions: string;
}

interface VisualCrossingResponse {
  resolvedAddress: string;
  timezone: string;
  currentConditions?: VisualCrossingHour;
  days: Array<{
    datetime: string;
    hours?: VisualCrossingHour[];
  }>;
}

function mapHour(hour: VisualCrossingHour): HourlyWeatherPoint {
  return {
    time: hour.datetime,
    epoch: hour.datetimeEpoch,
    temp: hour.temp,
    windspeed: hour.windspeed,
    precipprob: hour.precipprob ?? 0,
    conditions: hour.conditions,
  };
}

export async function GET(request: NextRequest) {
  const rawLocation = request.nextUrl.searchParams.get("location") ?? "";
  const parsed = locationSchema.safeParse(rawLocation);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Địa điểm không hợp lệ" },
      { status: 400 }
    );
  }

  const apiKey = process.env.WEATHER_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "Thiếu cấu hình WEATHER_API_KEY trên server" },
      { status: 500 }
    );
  }

  const encodedLocation = encodeURIComponent(parsed.data);
  const url =
    `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/` +
    `${encodedLocation}/yesterday/tomorrow` +
    `?unitGroup=metric&include=hours,current&key=${apiKey}&contentType=json`;

  try {
    const response = await fetch(url, { cache: "no-store" });

    if (!response.ok) {
      if (response.status === 400 || response.status === 404) {
        return NextResponse.json(
          { error: "Không tìm thấy địa điểm này. Vui lòng kiểm tra lại tên." },
          { status: 404 }
        );
      }
      if (response.status === 429) {
        return NextResponse.json(
          { error: "API đã đạt giới hạn lượt gọi hôm nay. Thử lại sau." },
          { status: 429 }
        );
      }
      return NextResponse.json(
        { error: "Không thể lấy dữ liệu thời tiết từ máy chủ ngoài." },
        { status: 502 }
      );
    }

    const raw: VisualCrossingResponse = await response.json();
    const allHours = raw.days.flatMap((day) => day.hours ?? []).map(mapHour);

    if (allHours.length === 0 || !raw.currentConditions) {
      return NextResponse.json({ data: null }, { status: 200 });
    }

    const nowEpoch = raw.currentConditions.datetimeEpoch;
    const past24h = allHours.filter((h) => h.epoch < nowEpoch).slice(-24);
    const next24h = allHours.filter((h) => h.epoch > nowEpoch).slice(0, 24);

    const data: WeatherData = {
      resolvedAddress: raw.resolvedAddress,
      timezone: raw.timezone,
      current: mapHour(raw.currentConditions),
      past24h,
      next24h,
    };

    return NextResponse.json({ data }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Lỗi kết nối tới dịch vụ thời tiết." },
      { status: 502 }
    );
  }
}