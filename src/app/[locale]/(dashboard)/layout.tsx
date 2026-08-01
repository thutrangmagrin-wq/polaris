import { Header } from "@/components/layout/Header";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground antialiased">
      <Header />
      <main className="flex-1 bg-muted/10 p-4 sm:p-6 lg:p-8">
        {children}
      </main>
    </div>
  );
}
