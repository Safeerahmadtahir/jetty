export default function Home() {
  return (
    <main className="min-h-screen p-8">
      <div className="container mx-auto text-center">
        <h1 className="text-4xl font-bold text-accent mb-4">Welcome to the Wolf Pack</h1>
        <p className="text-lg text-foreground mb-8">
          Discover the majesty of wolves, their pack dynamics, and their role in nature.
        </p>
        <div className="mb-8">
          <img src="/i.jpg" alt="Wolf" className="mx-auto rounded-lg shadow-lg w-96 h-auto" />
        </div>
        <div className="bg-secondary p-6 rounded-lg shadow-lg">
          <h2 className="text-2xl font-semibold text-accent mb-4">Wolf Facts</h2>
          <ul className="text-left text-foreground space-y-2">
            <li>• Wolves are highly social animals that live in packs.</li>
            <li>• A wolf pack can consist of 2 to 20 individuals.</li>
            <li>• Wolves communicate through howls, barks, and body language.</li>
            <li>• They play a crucial role in maintaining ecosystem balance.</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
