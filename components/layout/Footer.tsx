import Container from "@/components/ui/Container";

export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <Container className="py-6 text-sm text-white/60">
        © {new Date().getFullYear()} Hardware Store. All rights reserved.
      </Container>
    </footer>
  );
}
