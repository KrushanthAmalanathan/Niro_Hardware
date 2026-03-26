import Container from "@/components/ui/Container";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Homeowner",
    text: "Fast response, helpful advice, and genuine products. Easy to choose what I needed.",
  },
  {
    name: "Contractor",
    text: "Good stock availability for site work. Bulk pricing is fair and delivery is reliable.",
  },
  {
    name: "Renovation team",
    text: "Quality materials and clear guidance. Saved time during our renovation.",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="border-y border-white/10 py-20">
      <Container>

        {/* Header */}
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold md:text-4xl">
            Trusted by customers
          </h2>
          <p className="mt-3 text-white/70">
            Real feedback from homeowners, contractors, and renovation teams.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">

          {testimonials.map((t) => (
            <div
              key={t.name}
              className="group rounded-3xl border border-white/10 bg-white/5 p-7 transition hover:border-white/20 hover:bg-white/10"
            >

              {/* Stars */}
              <div className="flex gap-1 text-yellow-400">
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
              </div>

              {/* Quote */}
              <p className="mt-4 text-white/80 leading-relaxed">
                “{t.text}”
              </p>

              {/* Footer */}
              <div className="mt-6 flex items-center gap-3">

                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-sm font-semibold">
                  {t.name.charAt(0)}
                </div>

                <div className="text-sm text-white/70">
                  {t.name}
                </div>

              </div>

            </div>
          ))}

        </div>

      </Container>
    </section>
  );
}