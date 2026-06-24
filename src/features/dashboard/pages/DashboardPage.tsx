import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/components/ui/Card";
export function DashboardPage() {
  return (
    <section>
      <h1 className="text-3xl font-semibold">Dashboard</h1>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Overview</CardTitle>
            <CardDescription>Add feature-owned widgets here.</CardDescription>
          </CardHeader>
        </Card>
      </div>
    </section>
  );
}
