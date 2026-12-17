import { z } from "zod";

export const locationSchema = z
  .string()
  .trim()
  .min(2, "Vui lòng nhập ít nhất 2 ký tự")
  .max(80, "Tên địa điểm tối đa 80 ký tự")
  .regex(
    /^[\p{L}\p{N}\s,.\-]+$/u,
    "Chỉ cho phép chữ cái, số, khoảng trắng và dấu , . -"
  );

export interface HourlyWeatherPoint {
  time: string;
  epoch: number;
  temp: number;
  windspeed: number;
  precipprob: number;
  conditions: string;
}

export interface WeatherData {
  resolvedAddress: string;
  timezone: string;
  current: HourlyWeatherPoint;
  past24h: HourlyWeatherPoint[];
  next24h: HourlyWeatherPoint[];
}