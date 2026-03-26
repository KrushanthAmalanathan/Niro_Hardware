import Link from "next/link";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function FinalCTA() {
  return (
    <section className="py-14">
      <Container>
        <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 to-white/5 p-10">
          <h2 className="text-3xl font-semibold md:text-4xl">Need materials today?</h2>
          <p className="mt-3 max-w-2xl text-white/70">
            Get a quick quote, confirm availability, and choose delivery or pickup. We’ll help you pick
            the right products for the job.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/contact">
              <Button>Get a Quote</Button>
            </Link>
            <Link href="/products">
              <Button variant="ghost">Browse Products</Button>
            </Link>
          </div>

          <div className="mt-6 text-sm text-white/60">
            Tip: If you’re a contractor, ask for bulk pricing and recurring site supply.
          </div>
        </div>
      </Container>
    </section>
  );
}
