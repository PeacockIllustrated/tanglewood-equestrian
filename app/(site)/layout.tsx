import { Nav } from "@/components/nav";
import { Visit } from "@/components/visit";
import { ScrollProgress } from "@/components/scroll-progress";

/*
  The marketing site's chrome: the fixed nav with its scroll states, the thin
  orange scroll progress line, and the closing visit section and footer. Kept
  in a route group so the unlisted yard preview under /yard can carry its own
  quieter shell without inheriting any of this.
*/
export default function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main id="main">{children}</main>
      <Visit />
    </>
  );
}
