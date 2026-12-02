import { Container } from "./container";

export function PageShell({ title, home = false }: { title: string; home?: boolean }) {
  return (
    <Container className="page-shell">
      <p className="eyebrow">Hidden Manna Music</p>
      <h1>{title}</h1>
      <div className="placeholder-note">
        <span className="accent-rule" aria-hidden="true" />
        <p>{home ? "The site foundation is ready for review. Homepage content will follow in a later phase." : "Page content has not yet been supplied."}</p>
      </div>
    </Container>
  );
}
