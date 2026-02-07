import { Outlet } from 'react-router-dom';
import { VoltNavbar } from '@/components/nav/VoltNavbar';
import { Footer } from '@/components/footer/Footer';

export function PageLayout() {
  return (
    <div className="min-h-screen bg-dark-bg flex flex-col">
      <VoltNavbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
