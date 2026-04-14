import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

export default function TourCard({ tour }: any) {
  return (
    <Card>
      <img
        src="https://source.unsplash.com/400x250/?travel"
        className="rounded-xl mb-3"
      />

      <h2 className="text-lg font-semibold">{tour.title}</h2>
      <p className="text-gray-500 text-sm">3 Days • 2 Nights</p>

      <div className="flex justify-between items-center mt-3">
        <span className="font-bold text-primary">₹{tour.price}</span>
        <Button>View</Button>
      </div>
    </Card>
  );
}