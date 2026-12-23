import { Container } from "@/components/layout/Container";
import { DesktopNav } from "@/components/layout/DesktopNav";
import { MobileNavigation } from "@/components/layout/MobileNavigation";
import { ReefillLogo } from "@/components/ui/ReefillLogo";

export function Header() {
  return (
    <header className="relative z-30 border-b border-hairline bg-white">
      <Container>
        <div className="flex min-h-[68px] items-center justify-between gap-4 py-2.5 sm:min-h-[78px] sm:gap-6 sm:py-3">
          <ReefillLogo tone="dark" />
          <DesktopNav />
          <MobileNavigation />
        </div>
      </Container>
    </header>
  );
}
