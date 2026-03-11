import { ChevronLeft, ChevronRight } from "lucide-react";

interface CarouselControlsProps {
  onPrev: () => void;
  onNext: () => void;
}

const CarouselControls = ({ onPrev, onNext }: CarouselControlsProps) => (
  <div className="flex justify-center gap-4">
    <button
      onClick={onPrev}
      className="bg-primary text-primary-foreground rounded-full p-3 hover:scale-110 transition-transform"
    >
      <ChevronLeft className="w-5 h-5" />
    </button>
    <button
      onClick={onNext}
      className="bg-primary text-primary-foreground rounded-full p-3 hover:scale-110 transition-transform"
    >
      <ChevronRight className="w-5 h-5" />
    </button>
  </div>
);

export default CarouselControls;
