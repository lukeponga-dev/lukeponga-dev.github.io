import Container from "./Container";

export default function Footer() {
  return (
    <footer className="border-t border-slate/20 py-8 sm:py-12">
      <Container>
        <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <p className="font-mono text-xs text-slate">
            © {new Date().getFullYear()} Luke Ponga · Hamilton, New Zealand
          </p>
          <p className="font-mono text-xs text-slate">
            Built with Next.js + Tailwind
          </p>
        </div>
      </Container>
    </footer>
  );
}
