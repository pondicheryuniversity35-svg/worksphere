import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, Home } from "lucide-react";

export function NotFoundPage() {
  return (
    <div
      className="min-h-screen bg-background flex items-center justify-center p-8"
      data-ocid="not_found.page"
    >
      <div className="text-center max-w-md animate-fade-in">
        {/* 404 number */}
        <div className="relative mb-6">
          <span className="text-[10rem] font-display font-bold leading-none text-muted/60 select-none">
            404
          </span>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-5xl font-display font-bold text-foreground">
              Oops!
            </div>
          </div>
        </div>

        <h1 className="text-xl font-display font-semibold text-foreground mb-2">
          Page not found
        </h1>
        <p className="text-sm text-muted-foreground mb-8 max-w-xs mx-auto">
          The page you're looking for doesn't exist or has been moved. Let's get
          you back on track.
        </p>

        <div className="flex items-center justify-center gap-3">
          <Button
            asChild
            variant="outline"
            size="sm"
            className="gap-2"
            data-ocid="not_found.back_button"
          >
            <Link to="/dashboard">
              <ArrowLeft className="h-4 w-4" />
              Go back
            </Link>
          </Button>
          <Button
            asChild
            size="sm"
            className="gap-2"
            data-ocid="not_found.home_button"
          >
            <Link to="/dashboard">
              <Home className="h-4 w-4" />
              Dashboard
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
