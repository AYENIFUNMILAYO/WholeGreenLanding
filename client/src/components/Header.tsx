import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { PartnerFormDialog } from "@/components/PartnerFormDialog";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showPartnerForm, setShowPartnerForm] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-background/95 backdrop-blur-md shadow-sm"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">W</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-sm sm:text-base text-foreground">
                  Wholegreen Foundation
                </span>
                <span className="text-xs text-muted-foreground hidden sm:block">
                  Empowering Communities
                </span>
              </div>
            </div>

            <nav className="hidden md:flex items-center gap-8">
              <button
                onClick={() => scrollToSection("mission")}
                className="text-sm font-medium text-foreground hover:text-primary transition-colors"
                data-testid="link-mission"
              >
                Mission
              </button>
              <button
                onClick={() => scrollToSection("pillars")}
                className="text-sm font-medium text-foreground hover:text-primary transition-colors"
                data-testid="link-pillars"
              >
                Our Work
              </button>
              <button
                onClick={() => scrollToSection("youth-event")}
                className="text-sm font-medium text-foreground hover:text-primary transition-colors"
                data-testid="link-youth-event"
              >
                Events
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-sm font-medium text-foreground hover:text-primary transition-colors"
                data-testid="link-contact"
              >
                Contact
              </button>
            </nav>

            <div className="hidden md:flex items-center gap-3">
              <Button
                onClick={() => scrollToSection("contact")}
                variant="outline"
                size="sm"
                data-testid="button-join"
              >
                Join Us
              </Button>
              <Button
                onClick={() => scrollToSection("contact")}
                size="sm"
                data-testid="button-donate-header"
              >
                Donate
              </Button>
              <Button
                onClick={() => setShowPartnerForm(true)}
                variant="default"
                size="sm"
                data-testid="button-partner-header"
              >
                Partner With Us
              </Button>
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 hover-elevate active-elevate-2 rounded-md"
              data-testid="button-mobile-menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-foreground" />
              ) : (
                <Menu className="w-6 h-6 text-foreground" />
              )}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden bg-background border-t border-border">
            <div className="px-4 py-4 space-y-3">
              <button
                onClick={() => scrollToSection("mission")}
                className="block w-full text-left py-2 text-sm font-medium text-foreground hover:text-primary"
                data-testid="link-mobile-mission"
              >
                Mission
              </button>
              <button
                onClick={() => scrollToSection("pillars")}
                className="block w-full text-left py-2 text-sm font-medium text-foreground hover:text-primary"
                data-testid="link-mobile-pillars"
              >
                Our Work
              </button>
              <button
                onClick={() => scrollToSection("youth-event")}
                className="block w-full text-left py-2 text-sm font-medium text-foreground hover:text-primary"
                data-testid="link-mobile-youth-event"
              >
                Events
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="block w-full text-left py-2 text-sm font-medium text-foreground hover:text-primary"
                data-testid="link-mobile-contact"
              >
                Contact
              </button>
              <div className="pt-3 space-y-2">
                <Button
                  onClick={() => scrollToSection("contact")}
                  variant="outline"
                  className="w-full"
                  data-testid="button-mobile-join"
                >
                  Join Us
                </Button>
                <Button
                  onClick={() => scrollToSection("contact")}
                  className="w-full"
                  data-testid="button-mobile-donate"
                >
                  Donate
                </Button>
                <Button
                  onClick={() => {
                    setShowPartnerForm(true);
                    setIsMobileMenuOpen(false);
                  }}
                  variant="default"
                  className="w-full"
                  data-testid="button-mobile-partner"
                >
                  Partner With Us
                </Button>
              </div>
            </div>
          </div>
        )}
      </header>

      <PartnerFormDialog open={showPartnerForm} onOpenChange={setShowPartnerForm} />
    </>
  );
}
