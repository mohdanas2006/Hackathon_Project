import Header from './Header';
import MobileNav from './MobileNav';

export function AppLayout({ children }) {
  return (
    <div className="min-h-screen bg-surface pb-20 md:pb-0">
      <Header variant="app" />
      <main>{children}</main>
      <MobileNav />
    </div>
  );
}

export function LandingLayout({ children }) {
  return (
    <div className="min-h-screen bg-surface">
      <Header variant="landing" />
      <main>{children}</main>
    </div>
  );
}
