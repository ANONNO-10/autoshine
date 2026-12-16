import Link from "next/link";
import Container from "@/components/shared/Container";

export default function HomePage() {
  return (
    <>
      <section className="bg-base-200 py-24">
        <Container>
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="text-5xl font-bold">Make Your Car <span className="text-primary">Shine</span></h1>
            <p className="py-6 text-lg">Book professional car washing, detailing and repair services in a few clicks.</p>
            <Link href="/services" className="btn btn-primary">Explore Services</Link>
          </div>
        </Container>
      </section>

      <Container className="py-16">
        <h2 className="text-3xl font-bold text-center mb-10">Why Choose Us</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            ["⚡ Fast Booking", "Book your slot in under a minute."],
            ["🛡️ Trusted Experts", "Experienced and verified technicians."],
            ["💰 Fair Pricing", "Transparent prices, no hidden charges."],
          ].map(([title, desc]) => (
            <div key={title} className="card bg-base-100 shadow-md">
              <div className="card-body items-center text-center">
                <h3 className="card-title">{title}</h3>
                <p>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </>
  );
}
