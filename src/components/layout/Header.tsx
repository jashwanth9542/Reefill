import { Container } from "@/components/layout/Container";
import { DesktopNav } from "@/components/layout/DesktopNav";
import { HeaderActions } from "@/components/layout/HeaderActions";
import { MobileNavigation } from "@/components/layout/MobileNavigation";
import { ReefillLogo } from "@/components/ui/ReefillLogo";

export function Header() {
  return (
    <header className="relative z-30 border-b border-deep-brown/12 bg-cream">
      <Container>
        <div className="flex min-h-[60px] items-center justify-between gap-2.5 py-2 sm:min-h-[74px] sm:gap-5 sm:py-3">
          <div className="shrink-0">
            <ReefillLogo tone="dark" priority />
          </div>
          <DesktopNav />
          <div className="flex shrink-0 items-center gap-2">
            <HeaderActions />
            <MobileNavigation />
          </div>
        </div>
      </Container>
    </header>
  );
}
