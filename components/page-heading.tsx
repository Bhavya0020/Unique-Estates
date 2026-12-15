export function PageHeading({ children }: { children: React.ReactNode }) {
  return (
    <section className="pagehead">
      <div
        className="hero-bg"
        style={{ backgroundImage: "url('/img/tower.jpg')" }}
      />
      <div className="wrap">{children}</div>
    </section>
  );
}
