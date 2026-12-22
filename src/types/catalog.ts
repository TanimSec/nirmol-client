import type { StreamColor } from "@/lib/streams";

export interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
  acceptedExamples: string[];
  pricePerKg: number;
  streamColor: StreamColor;
}

export interface Area {
  id: string;
  name: string;
  city: string;
  description: string;
}
