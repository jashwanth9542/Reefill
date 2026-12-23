import { Container } from "@/components/layout/Container";
import { DesktopNav } from "@/components/layout/DesktopNav";
import { MobileNavigation } from "@/components/layout/MobileNavigation";
import { ReefillLogo } from "@/components/ui/ReefillLogo";

export function Header() {
  return (
    <header className="relative z-30 border-b border-deep-brown/12 bg-white">
      <Container>
        <div className="flex min-h-[68px] items-center justify-between gap-4 py-2.5 sm:min-h-[76px] sm:gap-6 sm:py-3">
          <div className="flex items-center gap-4">
            <ReefillLogo tone="dark" />
            <span className="hidden border-l border-hairline pl-4 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-warm-brown xl:inline-block">
              Visakhapatnam &amp; Anakapalli
            </span>
          </div>
          <DesktopNav />
          <MobileNavigation />
        </div>
      </Container>
    </header>
  );
}
