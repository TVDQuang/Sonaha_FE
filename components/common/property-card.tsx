import { Image } from "@heroui/image";
import NextLink from "next/link";

import { FALLBACK_IMAGE, PROPERTY_STATUS } from "@/constants";
import { PropertyType } from "@/types/admin/proprity-type";
import { formatPrice } from "@/utils/format";

export default function PropertyCard({
  property,
}: Readonly<{ property: PropertyType }>) {
  return (
    <NextLink
      className="block w-full overflow-hidden border border-default-200 bg-content1 shadow-sm transition-transform hover:scale-105"
      href={`/chi-tiet/${property.property_id}`}
    >
      <div className="relative">
        <Image
          removeWrapper
          alt={property.name}
          className="h-56 w-full rounded-none object-cover"
          src={property.thumbnail_url || FALLBACK_IMAGE}
        />
        <span className="absolute left-3 top-3 z-10 rounded bg-black/60 px-2 py-1 text-xs text-white">
          {PROPERTY_STATUS[property.status]}
        </span>
      </div>
      <div className="space-y-1 p-4">
        <h3 className="line-clamp-2 text-lg uppercase" title={property.name}>
          {property.name}
        </h3>
        <p className="text-sm text-default-600">
          Loại: {property.type_propertys.typePropertiesName}
        </p>
        <p className="text-sm text-default-500">
          {property.district}, {property.province}
        </p>
        <p className="text-xl font-bold text-red-500">
          {formatPrice(property.price)}
        </p>
      </div>
    </NextLink>
  );
}
