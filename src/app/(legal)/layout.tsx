export default function LegalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-secondary/50">
      <div className="container mx-auto max-w-4xl py-12 md:py-20">
        <div className="prose prose-lg mx-auto rounded-lg bg-background p-8 shadow-md">
          {children}
        </div>
      </div>
    </div>
  );
}
