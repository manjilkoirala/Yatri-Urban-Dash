export interface Route {
  name: string;
  id: number;
  stops: { name: string; gps: string }[];
  fares: number[][];
  createdAt: Date | string;
  updatedAt: Date | string;
}
