import { Info } from "lucide-react";
import { Badge } from "@/components/ui/Badge";

export function ScaleNoticeBanner({
  title = "Illustrative Simulation",
  message = "Planetary sizes, orbital radii, and speeds are visually scaled for 3D legibility and are not to physical scale.",
}: {
  title?: string;
  message?: string;
}) {
  return (
    <div className="space-y-1.5">
      <Badge variant="amber">{title}</Badge>
      <p className="text-xs leading-relaxed text-slate-300">
        <Info className="mr-1 inline h-3.5 w-3.5 text-cyan-300" />
        {message}
      </p>
    </div>
  );
}
