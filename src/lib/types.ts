export interface ApodEntry {
  date: string;
  title: string;
  explanation: string;
  url: string;
  hdurl?: string;
  media_type: "image" | "video";
  service_version: string;
  copyright?: string;
  thumbnail_url?: string;
}
