import { Link } from 'react-router-dom';
import { Home, ArrowLeft, Mountain } from 'lucide-react';
import { Button } from '@/components/ui/button';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <Mountain className="h-12 w-12 text-primary" />
        </div>
        
        <h1 className="text-6xl font-bold mb-4" style={{ fontFamily: 'DM Serif Display, Georgia, serif' }}>
          404
        </h1>
        
        <h2 className="text-2xl font-semibold mb-4">
          Lost in the Mountains?
        </h2>
        
        <p className="text-muted-foreground mb-8">
          The page you're looking for seems to have wandered off the trail. 
          Let's get you back on track.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild variant="outline">
            <Link to="/">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Go Back
            </Link>
          </Button>
          <Button asChild>
            <Link to="/">
              <Home className="h-4 w-4 mr-2" />
              Return Home
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
