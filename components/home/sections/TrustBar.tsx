"use client";

import Container from "@/components/ui/Container";

const services = [
  "✅ Genuine brands & warranty support",
  "🚚 Delivery or pickup options",
  "🧰 Tools & site materials available",
  "💬 Friendly product guidance",
  "🏗️ Bulk orders for contractors",
  "📍 Fast support for store pickup",
];

export default function TrustBar() {
  const loopedServices = [...services, ...services];

  return (
    <section className="overflow-hidden border-b border-white/10 bg-black">
      <Container className="py-4">
        <div className="relative overflow-hidden rounded-full border border-white/10 bg-white/[0.03]">
          <div className="trust-marquee flex min-w-max items-center gap-4 px-4 py-3">
            {loopedServices.map((service, index) => (
              <div
                key={`${service}-${index}`}
                className="flex shrink-0 items-center gap-4"
              >
                <span className="whitespace-nowrap text-sm font-medium text-white/75">
                  {service}
                </span>
                <span className="text-white/20">•</span>
              </div>
            ))}
          </div>

          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-black to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-black to-transparent" />
        </div>
      </Container>

      <style jsx>{`
        .trust-marquee {
          animation: trust-marquee 28s linear infinite;
        }

        .trust-marquee:hover {
          animation-play-state: paused;
        }

        @keyframes trust-marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}