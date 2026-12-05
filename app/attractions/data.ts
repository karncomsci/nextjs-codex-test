export type Attraction = {
  id: number;
  name: string;
  detail: string;
  coverimage: string;
  latitude: number;
  longitude: number;
};

export const attractionsUrl =
  process.env.ATTRACTIONS_API_URL ??
  "https://www.melivecode.com/api/attractions";

export function attractionMapUrl({ latitude, longitude }: Attraction) {
  return `https://www.google.com/maps/search/?api=1&query=${latitude}%2C${longitude}`;
}
