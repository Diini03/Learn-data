import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const NotFound = () => (
  <div className="min-h-dvh grid place-items-center px-6">
    <div className="text-center max-w-md">
      <div className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3">404</div>
      <h1 className="font-serif text-6xl md:text-7xl leading-[0.9] mb-4">Halkan ma jiro.</h1>
      <p className="text-muted-foreground mb-8">Bogga aad raadinayso wuu tegey ama weligiis ma jirin. Ku laabo canvas.</p>
      <Link to="/" className="inline-flex items-center gap-2 h-10 px-4 rounded-md bg-primary text-primary-foreground text-sm font-medium">
        <ArrowLeft className="h-4 w-4" /> Ku noqo canvas
      </Link>
    </div>
  </div>
);

export default NotFound;
