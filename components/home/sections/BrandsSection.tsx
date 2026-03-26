import Link from "next/link";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import BrandCloudGears from "../BrandCloudGears";
import BrandsShowcase from "@/components/home/BrandsShowcase";

export default function BrandsSection() {
  return <BrandsShowcase />;
}

// export default function BrandsSection() {
//   return (
//     <section className="py-12 border-y border-white/10">
//       <Container>
//         <div className="flex flex-wrap items-end justify-between gap-6">
//           <div className="max-w-2xl">
//             <h2 className="text-2xl font-semibold md:text-3xl">Popular brands</h2>
//             <p className="mt-2 text-white/70">
//               We only bring brands we confidently recommend for durability, finish quality, and site performance.
//             </p>
//           </div>

//           <Link href="/products">
//             <Button variant="ghost">Explore Brand Catalogues</Button>
//           </Link>
//         </div>

//         {/* Replace this box with your existing BrandBubbles component if you want */}
//         <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-8 text-white/70">
//           <BrandCloudGears />
//         </div>
//       </Container>
//     </section>
//   );
// }
