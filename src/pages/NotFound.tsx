import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  return (
    <div className="container py-32 max-w-xl text-center">
      <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-4">
        Error 404
      </div>
      <h1 className="font-serif text-6xl md:text-7xl leading-none mb-6">Page not found.</h1>
      <p className="text-muted-foreground mb-8">
        The link is stale, or the page never existed. Head back and try again.
      </p>
      <div className="flex justify-center gap-3">
        <Button asChild>
          <Link to="/">Back to home</Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/paths">Learning paths</Link>
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
