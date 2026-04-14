import Hero from "@/components/home/Hero";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

export default function Home() {
  return (
    <div className="bg-background dark:bg-gray-950 min-h-screen">

      {/* HERO SECTION */}
      <Hero />

      {/* FEATURES SECTION */}
      <section className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-3 gap-6">

        <Card>
          <h3 className="text-xl font-semibold text-primary dark:text-white">
            AI Trip Planner
          </h3>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            Get personalized itineraries based on your budget, destination, and travel style.
          </p>
        </Card>

        <Card>
          <h3 className="text-xl font-semibold text-primary dark:text-white">
            Hidden Gems
          </h3>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            Discover unique places through our Khazana Map and explore beyond tourist spots.
          </p>
        </Card>

        <Card>
          <h3 className="text-xl font-semibold text-primary dark:text-white">
            Local Connect
          </h3>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            Connect with local guides and make your travel more authentic and memorable.
          </p>
        </Card>

      </section>

      {/* CTA SECTION */}
      <section className="bg-primary text-white text-center py-16 px-4 flex flex-col items-center">
        
        <h2 className="text-3xl md:text-4xl font-bold">
          Start your journey today
        </h2>

        <p className="mt-3 opacity-80">
          Plan smarter, travel better with TripMeet
        </p>

        {/* ✅ CENTERED BUTTON */}
        <div className="mt-6 flex justify-center">
          <Button variant="accent" size="lg">
            Plan My Trip
          </Button>
        </div>

      </section>

    </div>
  );
}