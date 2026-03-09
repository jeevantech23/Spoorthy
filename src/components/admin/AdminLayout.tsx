import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, FileText, Briefcase, MessageSquare, LogOut, Baby } from 'lucide-react';
import { cn } from '../../lib/utils';

const navigation = [
  { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { name: 'Posts', href: '/admin/posts', icon: FileText },
  { name: 'Services', href: '/admin/services', icon: Briefcase },
  { name: 'Messages', href: '/admin/messages', icon: MessageSquare },
];

export function AdminLayout() {
  const location = useLocation();

  return (
    <div className="flex min-h-screen bg-yellow-50">
      {/* Sidebar */}
      <div className="hidden w-64 flex-col bg-green-900 md:flex">
        <div className="flex h-16 shrink-0 items-center px-6">
          <Link to="/" className="flex items-center gap-2 text-white">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-yellow-400 text-green-900">
              <Baby className="h-5 w-5" />
            </div>
            <span className="text-lg font-extrabold tracking-tight">Admin Panel</span>
          </Link>
        </div>
        <div className="flex flex-1 flex-col overflow-y-auto">
          <nav className="flex-1 space-y-1 px-4 py-4">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={cn(
                    isActive
                      ? 'bg-green-800 text-white'
                      : 'text-green-100 hover:bg-green-800 hover:text-white',
                    'group flex items-center rounded-xl px-3 py-2 text-sm font-bold transition-colors'
                  )}
                >
                  <item.icon
                    className={cn(
                      isActive ? 'text-yellow-400' : 'text-green-300 group-hover:text-yellow-400',
                      'mr-3 h-5 w-5 flex-shrink-0 transition-colors'
                    )}
                    aria-hidden="true"
                  />
                  {item.name}
                </Link>
              );
            })}
          </nav>
          <div className="p-4">
            <Link
              to="/"
              className="group flex w-full items-center rounded-xl px-3 py-2 text-sm font-bold text-green-100 hover:bg-green-800 hover:text-white transition-colors"
            >
              <LogOut className="mr-3 h-5 w-5 text-green-300 group-hover:text-yellow-400 transition-colors" />
              Back to Site
            </Link>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <main className="flex-1 overflow-y-auto p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
