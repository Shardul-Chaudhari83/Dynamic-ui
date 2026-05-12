import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Button } from './components/Button';
import { Card, CardHeader, CardContent, CardFooter } from './components/Card';
import { Input } from './components/Input';

const MainApplication = () => {
  const [userEmail, setUserEmail] = useState('');

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUserEmail(e.target.value);
  };

  return (
    <div className="min-h-screen pt-16 selection:bg-brand-primary/30">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-24">
        
        {/* Hero Section */}
        <section className="text-center space-y-8 pt-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary/10 text-brand-primary text-sm font-medium animate-pulse">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-primary"></span>
            </span>
            Tailwind CSS v4 is here
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
            Build incredible <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-secondary">
              User Interfaces
            </span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-xl text-brand-text-muted">
            Leverage the power of dynamic pre-styled components, sleek typography, and a cohesive design language tailored to your brand.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button size="lg" className="w-full sm:w-auto gap-2">
              Get Started
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Button>
            <Button variant="secondary" size="lg" className="w-full sm:w-auto">
              View Documentation
            </Button>
          </div>
        </section>

        {/* Feature Display Area */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Reusable Components</h2>
            <p className="text-brand-text-muted text-lg">
              Our pre-built components are designed to be accessible, responsive, and easy to customize. Drag and drop into your React application instantly.
            </p>
            
            <div className="flex flex-wrap gap-4 p-6 bg-brand-surface border border-brand-border rounded-2xl">
              <Button variant="primary">Primary Action</Button>
              <Button variant="secondary">Secondary Action</Button>
              <Button variant="outline">Outline Variant</Button>
            </div>
          </div>

          <Card className="hover:border-brand-primary/50 transition-colors">
            <CardHeader>
              <h3 className="text-xl font-semibold">Sign up for early access</h3>
              <p className="text-sm text-brand-text-muted mt-1">Join thousands of developers building better UIs.</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input
                label="Full Name"
                placeholder="John Doe"
              />
              <Input
                label="Email Address"
                type="email"
                placeholder="john@example.com"
                value={userEmail}
                onChange={handleEmailChange}
              />
            </CardContent>
            <CardFooter className="flex justify-end">
              <Button>Subscribe Now</Button>
            </CardFooter>
          </Card>

        </section>
      </main>
    </div>
  );
};

export default MainApplication;
