import Container from "./Container";

export default function Footer() {
  return (
    <footer className="bg-neutral text-neutral-content mt-16 py-8">
      <Container>
        <div className="text-center">
          <p className="text-xl font-bold">🚗 AutoShine</p>
          <p className="text-sm opacity-70">Your trusted car service partner.</p>
          <p className="text-xs opacity-50 mt-3">© {new Date().getFullYear()} AutoShine. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
}
