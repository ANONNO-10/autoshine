import Link from "next/link";

export default function ServiceCard({ service }) {
  return (
    <div className="card bg-base-100 shadow-md hover:shadow-xl transition">
      <div className="card-body">
        <h3 className="card-title">{service.title}</h3>
        <p className="text-sm opacity-80">{service.description}</p>
        <div className="card-actions justify-between items-center mt-4">
          <span className="text-lg font-bold text-primary">${service.price}</span>
          <Link href={`/services/${service.slug}`} className="btn btn-primary btn-sm">View Details</Link>
        </div>
      </div>
    </div>
  );
}
