import Container from "@/components/shared/Container";
import ServiceCard from "./component/ServiceCard";
import { services } from "@/lib/servicesData";

export const metadata = { title: "Services | AutoShine" };

export default function ServicesPage() {
  return (
    <Container className="py-12">
      <h1 className="text-4xl font-bold text-center mb-10">Our Services</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s) => (
          <ServiceCard key={s.slug} service={s} />
        ))}
      </div>
    </Container>
  );
}
