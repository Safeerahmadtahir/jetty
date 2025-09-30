export default function About() {
  return (
    <main className="min-h-screen p-8">
      <div className="container mx-auto">
        <h1 className="text-4xl font-bold text-accent mb-4 text-center">About Wolves</h1>
        <div className="bg-secondary p-6 rounded-lg shadow-lg mb-8">
          <h2 className="text-2xl font-semibold text-accent mb-4">The Majestic Wolf</h2>
          <p className="text-foreground mb-4">
            Wolves are iconic predators that have roamed the Earth for thousands of years. Known for their intelligence,
            loyalty, and complex social structures, wolves play a vital role in maintaining healthy ecosystems.
          </p>
          <p className="text-foreground">
            In wolf packs, each member has a specific role, from the alpha leaders to the omega members. This social
            hierarchy ensures the pack's survival and success in hunting and raising young.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-secondary p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold text-accent mb-2">Physical Characteristics</h3>
            <ul className="text-foreground space-y-1">
              <li>• Weight: 40-175 lbs (18-80 kg)</li>
              <li>• Height: 26-32 inches at shoulder</li>
              <li>• Lifespan: 6-13 years in the wild</li>
              <li>• Distinctive howl for communication</li>
            </ul>
          </div>
          <div className="bg-secondary p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold text-accent mb-2">Habitat</h3>
            <p className="text-foreground">
              Wolves inhabit diverse environments including forests, tundras, grasslands, and deserts across North
              America, Europe, Asia, and Africa. They are highly adaptable but require large territories for hunting.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}