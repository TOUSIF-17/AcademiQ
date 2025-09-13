import React, { useState } from 'react';
import { Menu, X, Home, Info, LogIn, User, BarChart3, Users, Award, MessageSquare } from 'lucide-react';
import { Button } from './ui/button.jsx';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet.jsx';
import { Separator } from './ui/separator.jsx';

export function Navigation({ isLoggedIn, onSignIn, onSignOut, currentView, onNavigate, userInfo }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleNavigate = (view) => {
    onNavigate(view);
    setIsMobileMenuOpen(false);
  };

  const navigationItems = isLoggedIn ? [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'faculty', label: 'Faculty', icon: Users },
    { id: 'rankings', label: 'Rankings', icon: Award },
    { id: 'feedback', label: 'Feedback', icon: MessageSquare },
  ] : [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'about', label: 'About', icon: Info },
  ];

  return (
    <nav className="bg-white border-b border-border sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Brand */}
          <div className="flex items-center">
            {/* Mobile Hamburger Menu - Left Side Drawer */}
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <button
                  className="inline-flex items-center justify-center p-2 rounded-md text-foreground hover:text-primary hover:bg-accent focus:outline-none focus:ring-2 focus:ring-inset focus:ring-ring transition-colors md:hidden"
                >
                  <Menu className="h-6 w-6" />
                </button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80">
                <SheetHeader>
                  <SheetTitle className="text-left text-2xl font-bold text-primary">AcademiQ</SheetTitle>
                  <SheetDescription className="text-left text-sm text-muted-foreground">
                    Navigate through the AcademiQ platform
                  </SheetDescription>
                </SheetHeader>
                
                <div className="mt-6 space-y-2">
                  {navigationItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleNavigate(item.id)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
                          currentView === item.id
                            ? 'bg-primary text-primary-foreground'
                            : 'text-foreground hover:bg-accent hover:text-accent-foreground'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                        <span className="font-medium">{item.label}</span>
                      </button>
                    );
                  })}
                </div>

                <Separator className="my-6" />

                {/* User Section in Drawer */}
                <div className="space-y-4">
                  {isLoggedIn ? (
                    <>
                      <div className="flex items-center gap-3 px-4 py-2 bg-accent/50 rounded-lg">
                        <div className="bg-primary text-primary-foreground rounded-full p-2">
                          <User className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="font-medium text-sm">{userInfo?.name || 'User'}</p>
                          <p className="text-xs text-muted-foreground">{userInfo?.email || 'user@example.com'}</p>
                        </div>
                      </div>
                      <Button 
                        onClick={onSignOut} 
                        variant="outline" 
                        className="w-full justify-center"
                      >
                        Sign Out
                      </Button>
                    </>
                  ) : (
                    <Button 
                      onClick={onSignIn} 
                      className="w-full justify-center flex items-center gap-2"
                    >
                      <LogIn className="h-4 w-4" />
                      Sign In
                    </Button>
                  )}
                </div>
              </SheetContent>
            </Sheet>
            
            <div className="flex-shrink-0 ml-2 md:ml-0">
              <h1 className="text-2xl font-bold text-primary">AcademiQ</h1>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavigate(item.id)}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${
                      currentView === item.id
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Auth Button */}
          <div className="hidden md:block">
            {isLoggedIn ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <User className="h-4 w-4" />
                  <span>{userInfo?.name || 'User'}</span>
                </div>
                <Button onClick={onSignOut} variant="outline" size="sm">
                  Sign Out
                </Button>
              </div>
            ) : (
              <Button onClick={onSignIn} className="flex items-center gap-2">
                <LogIn className="h-4 w-4" />
                Sign In
              </Button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
