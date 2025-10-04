import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle2, Lock, Zap } from 'lucide-react';

const Index = () => {
  return (
    <div className="min-h-screen bg-background animate-fade-in">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-20">
        <div className="text-center space-y-6 animate-slide-up">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
            Manage Your Tasks
            <span className="block text-primary mt-2">Effortlessly</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A powerful task management platform with authentication, real-time updates, and beautiful UI
          </p>
          <div className="flex gap-4 justify-center mt-8">
            <Link to="/auth/signup">
              <Button size="lg" className="group">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/auth/login">
              <Button size="lg" variant="outline">
                Sign In
              </Button>
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mt-24">
          {[
            {
              icon: Lock,
              title: 'Secure Authentication',
              description: 'JWT-based authentication with password hashing and secure token management',
            },
            {
              icon: CheckCircle2,
              title: 'Task Management',
              description: 'Create, update, delete, and track your tasks with an intuitive interface',
            },
            {
              icon: Zap,
              title: 'Fast & Responsive',
              description: 'Built with React and optimized for performance on all devices',
            },
          ].map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="p-6 rounded-lg border bg-card hover:shadow-lg transition-shadow animate-scale-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Index;
