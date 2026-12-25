import { PropertyStatus } from "@/types";

export type TypeProperty = {
  typePropertiesId: number;
  typePropertiesName: string;
};

export type PropertyMedia = {
  image_id: number;
  property_id: number;
  image_url: string;
};

export type PropertyContent = {
  id: number;
  property_id: number;
  title: string;
  content: string;
  imagecontent_url: string | null;
};

export type PropertyType = {
  property_id: number;
  type_propertiesID: number;
  name: string;
  price: number | null;
  area: string;
  status: PropertyStatus;
  thumbnail_url: string | null;
  banner_status: boolean;
  province: string;
  district: string;
  ward: string;
  house_number: string;
  house_direction: string | null;
  balcony_direction: string | null;
  number_of_bedrooms: number | null;
  number_of_bathrooms: number | null;
  legal_status: string | null;
  furniture: string | null;
  road_surface: string | null;
  sold_at: string | null;
  created_at: string;
  updated_at: string;
  type_propertys: TypeProperty;
  property_images: PropertyMedia[];
  content_property: PropertyContent[];
};

export type PropertyPage = {
  properties: PropertyType[];
  totalPage: number;
  currentPage: number;
  totalItems: number;
};

export type PropertyFilter = {
  name?: string;
  province?: string;
  district?: string;
  type_propertiesID?: string;
  status?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: "newest" | "price_asc" | "price_desc";
  page?: number;
  limit?: number;
};

export type PropertyBanner = Pick<
  PropertyType,
  "property_id" | "name" | "thumbnail_url" | "status" | "banner_status"
>;

export type TrashedProperty = Pick<
  PropertyType,
  "property_id" | "name" | "thumbnail_url"
> & { deleted_at: string };
