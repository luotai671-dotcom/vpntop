import servicesRaw from './services.json';

export interface AirportService {
  id: string;
  name: string;
  rank: number;
  displayOrder: number;
  url: string;
  couponCode: string;
  startingPrice: string;
  lineType: string;
  protocol: string;
  featured: boolean;
  reviewUrl: string;
  profileUrl: string;
  lastVerified: string;
}

export const ALL_SERVICES: AirportService[] = [...(servicesRaw as AirportService[])].sort(
  (a, b) => a.displayOrder - b.displayOrder
);

export const FEATURED_SERVICE: AirportService =
  ALL_SERVICES.find((s) => s.featured) ?? ALL_SERVICES[0];

export function getServiceById(id: string): AirportService | undefined {
  return ALL_SERVICES.find((s) => s.id === id);
}
