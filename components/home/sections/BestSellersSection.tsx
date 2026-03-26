import Link from "next/link";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import BestSellersMarquee from "@/components/home/BestSellersMarquee";

export default function BestSellersSection() {
  return <BestSellersMarquee />;
}


// export default function BestSellersSection() {
//   return (
//     <section className="py-12">
//       <Container>
//         <div className="flex flex-wrap items-end justify-between gap-6">
//           <div className="max-w-2xl">
//             <h2 className="text-2xl font-semibold md:text-3xl">Best sellers</h2>
//             <p className="mt-2 text-white/70">
//               Most requested items this month — ideal for daily site work and home upgrades.
//               Ask for bulk pricing or availability.
//             </p>
//           </div>

//           <div className="flex gap-3">
//             <Link href="/contact">
//               <Button variant="ghost">Request Bulk Price</Button>
//             </Link>
//             <Link href="/products">
//               <Button>See All Products</Button>
//             </Link>
//           </div>
//         </div>

//         {/* Replace this with your existing scrolling best-seller strip */}
//         <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-8 text-white/70">
//           Paste your Best Sellers auto-scroll component here.
//         </div>
//       </Container>
//     </section>
//   );
// }
