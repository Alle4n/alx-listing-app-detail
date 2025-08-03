import { useRouter } from "next/router";
import { PROPERTYLISTINGSAMPLE } from "@/constants";
import PropertyDetail from "../../components/property/PropertyDetail";

export default function PropertyPage() {
  const router = useRouter();
  const { id } = router.query;

  const property = PROPERTYLISTINGSAMPLE.find(
    (item) => item.name.toLowerCase().replace(/\s+/g, "-") === id
  );

  if (!property) return <p className="text-center mt-10">Property not found</p>;

  return <PropertyDetail property={property} />;
}
