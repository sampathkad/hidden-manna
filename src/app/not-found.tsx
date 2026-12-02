import Link from "next/link";
import { Container } from "@/components/container";

export default function NotFound() {
  return <Container className="page-shell"><p className="eyebrow">404</p><h1>Page not found</h1><Link className="text-link" href="/">Return home</Link></Container>;
}
