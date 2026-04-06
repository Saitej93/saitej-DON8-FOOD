import Image from 'next/image';

export default function AboutUsPage() {
  return (
    <>
      <h1 className="font-headline text-4xl font-bold text-primary">About Don8Food</h1>
      <p className="lead mt-4 text-xl text-muted-foreground">
        We are a passionate team dedicated to creating a world with zero hunger and zero food waste.
      </p>

      <Image 
        src="https://placehold.co/800x400.png" 
        data-ai-hint="team photo"
        alt="The Don8Food Team" 
        width={800} height={400} 
        className="my-8 rounded-lg shadow-md"
      />

      <h2 className="mt-12 font-headline text-3xl font-bold">Our Mission</h2>
      <p>
        Our mission is to bridge the gap between food surplus and food scarcity. We leverage technology to create an efficient, scalable, and community-driven network that redirects perfectly good food from going to waste into the hands of those who need it most. We believe in the power of collective action to create "Waste to Wonder" stories every single day.
      </p>

      <h2 className="mt-12 font-headline text-3xl font-bold">Our Vision</h2>
      <p>
        We envision a future where every community is food-secure and environmentally sustainable. A future where technology and human compassion work hand-in-hand to ensure that no one goes hungry while edible food is discarded. Don8Food aims to be the leading platform in this global movement, empowering individuals, NGOs, and corporations to be a part of the solution.
      </p>

      <h2 className="mt-12 font-headline text-3xl font-bold">Our Story</h2>
      <p>
        Don8Food was born from a simple observation: the staggering amount of food wasted daily in our cities, existing alongside profound hunger. Our founders, a mix of tech innovators, social workers, and food industry veterans, came together with a shared belief that this problem was solvable. We started small, with a simple app and a handful of local partners. Today, we've grown into a thriving ecosystem, but our core purpose remains the same: to serve surpluses, and to serve with heart.
      </p>
    </>
  );
}
