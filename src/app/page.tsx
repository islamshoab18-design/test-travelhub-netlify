import DestinationList from "@/components/destination-list";

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      <section className="text-center my-12">
        <h1 className="font-headline text-5xl md:text-7xl font-bold text-primary">
          Find Your Next Adventure
        </h1>
        <p className="text-muted-foreground mt-4 text-lg md:text-xl max-w-2xl mx-auto">
          Explore breathtaking destinations, create unforgettable memories, and book your dream vacation with Travel Hub.
        </p>
      </section>

      <DestinationList />
    </div>
  );
}
