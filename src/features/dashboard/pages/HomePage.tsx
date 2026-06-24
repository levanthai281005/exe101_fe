import Link from "next/link";
import { Button } from "@/shared/components/ui/Button";

export function HomePage() {
  return (
    <section className="py-20">
      <h1 className="max-w-3xl text-5xl font-bold tracking-tight">
        A production-ready foundation for your next application.
      </h1>
      <p className="mt-6 max-w-xl text-lg text-neutral-600">
        Feature-based, typed, and ready to grow with your team.
      </p>
      <Button className="mt-8" asChild>
        <Link href="/login">Get started</Link>
      </Button>
    </section>
  );
}
