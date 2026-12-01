import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <Container className="flex min-h-[70dvh] flex-col justify-center pt-32 pb-20">
      <h1 className="t-display max-w-[18ch]">This page doesn&apos;t exist.</h1>
      <p className="mt-4 max-w-md text-paper-dim">The link may be out of date. Head back to the homepage or browse the work.</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Button href="/">Go to homepage</Button>
        <Button href="/work" variant="secondary">
          View work
        </Button>
      </div>
    </Container>
  );
}
