import Link from "next/link";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/components/ui/Card";

export function RegisterPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-neutral-50 px-6">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Create an account</CardTitle>
          <CardDescription>
            Registration is ready for your backend contract.
          </CardDescription>
        </CardHeader>
        <Link className="text-sm underline" href="/login">
          Return to login
        </Link>
      </Card>
    </main>
  );
}
