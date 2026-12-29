import React, { useState } from 'react';
import {
  Activity,
  BarChart3,
  Bell,
  CheckSquare,
  ClipboardList,
  LayoutGrid,
  LogOut,
  Menu,
  Search,
  SlidersHorizontal,
  Users,
  X,
} from 'lucide-react';
import { useApp } from '../store/AppContext';
import { AppRoute } from '../types';
import { Avatar, Modal, TeaminLogo, ToastStack } from './ui';

interface AppShellProps {
  title: string;
  children: React.ReactNode;
  showBottomUser?: boolean;
}

const navGroups: {
  heading: string;
  items: { label: string; route: AppRoute; icon: React.ComponentType<{ className?: string }>; matchRoutes?: AppRoute[] }[];
}[] = [
  {
    heading: 'Workspace',
    items: [
      {
        label: 'Overview',
        route: 'overview',
        icon: LayoutGrid,
        matchRoutes: ['overview', 'attention', 'blocker-detail'],
      },
      {
        label: 'Task assignments',
        route: 'tasks',
        icon: CheckSquare,
        matchRoutes: ['tasks', 'task-create', 'task-review', 'task-detail', 'task-edit', 'task-updated'],
      },
      {
        label: 'My To-do',
        route: 'todo',
        icon: ClipboardList,
        matchRoutes: ['todo', 'todo-detail'],
      },
    ],
  },
  {
    heading: 'Management',
    items: [
      { label: 'Department & team', route: 'team', icon: Users },
      { label: 'Workload & support', route: 'workload', icon: Activity },
      { label: 'Performance insights', route: 'insights', icon: BarChart3 },
    ],
  },
  {
    heading: 'Account',
    items: [
      { label: 'Notifications', route: 'notifications', icon: Bell },
      {
        label: 'Settings',
        route: 'settings',
        icon: SlidersHorizontal,
        matchRoutes: ['settings', 'settings-preferences'],
      },
    ],
  },
];

export const AppShell: React.FC<AppShellProps> = ({
  title,
  children,
  showBottomUser = false,
}) => {
  const {
    route,
    navigate,
    profile,
    logout,
    unreadCount,
    toasts,
    dismissToast,
    browseOpen,
    setBrowseOpen,
    tasks,
    members,
  } = useApp();

  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [browseQuery, setBrowseQuery] = useState('');

  const handleNav = (target: AppRoute) => {
    navigate(target);
    setMobileNavOpen(false);
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white">
      {/* Brand header */}
      <div className="px-6 pt-6 pb-5 flex items-center justify-between">
        <button
          type="button"
          onClick={() => handleNav('overview')}
          className="cursor-pointer focus:outline-none"
          aria-label="Teamin home"
        >
          <TeaminLogo height={30} />
        </button>
        <button
          type="button"
          onClick={() => setMobileNavOpen(false)}
          className="lg:hidden w-8 h-8 rounded-lg hover:bg-[#F5E8F7] text-[#605769] flex items-center justify-center cursor-pointer"
          aria-label="Close sidebar"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Browse workspace pill */}
      <div className="px-4 mb-5">
        <button
          type="button"
          onClick={() => {
            setBrowseOpen(true);
            setMobileNavOpen(false);
          }}
          className="w-full h-11 rounded-full bg-[#F1F3F6] hover:bg-[#EAECEF] px-4 flex items-center gap-2.5 text-[13px] font-medium text-[#4C4654] transition cursor-pointer"
        >
          <LayoutGrid className="w-4 h-4 text-[#605769]" />
          <span>Browse workspace</span>
        </button>
      </div>

      {/* Navigation groups */}
      <div className="flex-1 overflow-y-auto px-3 space-y-6 pb-4">
        {navGroups.map((group) => (
          <div key={group.heading}>
            <p className="px-3 mb-2 text-[11px] font-semibold text-[#777280] tracking-[0.01em]">
              {group.heading}
            </p>
            <nav className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = item.matchRoutes
                  ? item.matchRoutes.includes(route)
                  : route === item.route;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleNav(item.route)}
                    className={`w-full h-10 px-3 rounded-full flex items-center gap-3 text-[13px] transition cursor-pointer ${
                      active
                        ? 'bg-[#F5E8F7] text-[#752092] font-semibold'
                        : 'text-[#292334] hover:bg-[#F8F3FA] font-medium'
                    }`}
                  >
                    <Icon
                      className={`w-[17px] h-[17px] shrink-0 ${
                        active ? 'text-[#752092]' : 'text-[#605769]'
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
              {group.heading === 'Account' && (
                <button
                  type="button"
                  onClick={logout}
                  className="w-full h-10 px-3 rounded-full flex items-center gap-3 text-[13px] font-medium text-[#292334] hover:bg-[#FBE7EA]/60 hover:text-[#AB4552] transition cursor-pointer"
                >
                  <LogOut className="w-[17px] h-[17px] text-[#605769]" />
                  <span>Log out</span>
                </button>
              )}
            </nav>
          </div>
        ))}
      </div>

      {/* Bottom user pill (shown on detail/sub-pages per SVGs and always on mobile drawer) */}
      <div className={`px-3 pb-4 pt-2 ${showBottomUser ? 'block' : 'lg:hidden block'}`}>
        <button
          type="button"
          onClick={() => handleNav('settings')}
          className="w-full h-12 px-2.5 rounded-full bg-[#F1F3F6] hover:bg-[#EAECEF] flex items-center gap-2.5 transition cursor-pointer"
        >
          <Avatar
            initials={profile.initials}
            imageUrl={profile.avatarUrl}
            size="sm"
            bg="#752092"
            ink="#FFFFFF"
          />
          <span className="text-[13px] font-semibold text-[#141B29] truncate">
            {profile.fullName}
          </span>
        </button>
      </div>
    </div>
  );

  const quickLinks = [
    { label: 'Department overview', sub: 'Summary & needs attention', route: 'overview' as AppRoute },
    { label: 'Tasks needing attention', sub: 'Overdue & at-risk queue', route: 'attention' as AppRoute },
    { label: 'Task assignments', sub: 'Manage & create assignments', route: 'tasks' as AppRoute },
    { label: 'Create an assignment', sub: 'Assign work to a teammate', route: 'task-create' as AppRoute },
    { label: 'My To-do', sub: 'Personal manager action items', route: 'todo' as AppRoute },
    { label: 'Department & team', sub: `${members.length} team members`, route: 'team' as AppRoute },
    { label: 'Notifications', sub: `${unreadCount} unread updates`, route: 'notifications' as AppRoute },
    { label: 'Manager settings', sub: 'Profile & delivery schedule', route: 'settings' as AppRoute },
  ];

  const q = browseQuery.toLowerCase().trim();
  const filteredLinks = quickLinks.filter(
    (l) => !q || l.label.toLowerCase().includes(q) || l.sub.toLowerCase().includes(q)
  );
  const filteredTasks = tasks.filter(
    (t) => !q || t.title.toLowerCase().includes(q) || t.subtitle.toLowerCase().includes(q)
  );

  return (
    <div className="min-h-screen flex bg-[#FBF9FC]">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block w-[272px] shrink-0 bg-white border-r border-[#EEEAF1] sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileNavOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 flex bg-[#141B29]/35 backdrop-blur-[1px]"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setMobileNavOpen(false);
          }}
        >
          <aside className="w-[272px] max-w-[85vw] h-full bg-white shadow-xl animate-fade-in">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top White Header */}
        <header className="sticky top-0 z-30 h-[72px] bg-white border-b border-[#EEEAF1] px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="lg:hidden w-9 h-9 rounded-lg hover:bg-[#F5E8F7] text-[#292334] flex items-center justify-center cursor-pointer shrink-0"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-[17px] sm:text-[26px] font-bold text-[#141B29] tracking-[-0.025em] truncate">
              {title}
            </h1>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigate('notifications')}
              className="relative w-10 h-10 rounded-xl bg-[#F5E8F7] hover:bg-[#edd7f2] text-[#752092] flex items-center justify-center transition cursor-pointer"
              aria-label="Notifications"
            >
              <Bell className="w-[18px] h-[18px]" />
              {unreadCount > 0 && (
                <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#752092] ring-2 ring-[#F5E8F7]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => navigate('settings')}
              className="h-11 p-1.5 sm:pr-5 rounded-full bg-[#F1F3F6] hover:bg-[#EAECEF] flex items-center gap-2.5 transition cursor-pointer"
            >
              <Avatar
                initials={profile.initials}
                imageUrl={profile.avatarUrl}
                size="sm"
                bg="#752092"
                ink="#FFFFFF"
              />
              <span className="hidden sm:inline text-[13px] font-semibold text-[#141B29]">
                {profile.fullName}
              </span>
            </button>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 px-4 sm:px-8 py-6 sm:py-7 max-w-[1440px] w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Browse Workspace Modal */}
      <Modal
        open={browseOpen}
        onClose={() => {
          setBrowseOpen(false);
          setBrowseQuery('');
        }}
        title="Browse workspace"
        subtitle={`Quickly jump anywhere inside ${profile.workspace}.`}
        maxWidth="max-w-[520px]"
      >
        <div className="relative mb-4">
          <Search className="w-4 h-4 text-[#777280] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            autoFocus
            value={browseQuery}
            onChange={(e) => setBrowseQuery(e.target.value)}
            placeholder="Search pages, tasks, or team..."
            className="w-full h-11 pl-10 pr-4 rounded-xl border border-[#DDD5DF] text-[14px] outline-none focus:border-[#752092] focus:ring-3 focus:ring-[#752092]/12"
          />
        </div>
        <div className="max-h-[340px] overflow-y-auto space-y-1">
          <p className="px-2 py-1 text-[11px] font-semibold text-[#777280] uppercase tracking-wider">
            Pages
          </p>
          {filteredLinks.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => {
                navigate(item.route);
                setBrowseOpen(false);
                setBrowseQuery('');
              }}
              className="w-full px-3 py-2.5 rounded-xl hover:bg-[#F5E8F7] flex items-center justify-between text-left transition cursor-pointer"
            >
              <span className="text-[13px] font-semibold text-[#141B29]">
                {item.label}
              </span>
              <span className="text-[12px] text-[#605769]">{item.sub}</span>
            </button>
          ))}
          {filteredTasks.length > 0 && (
            <>
              <p className="px-2 pt-3 pb-1 text-[11px] font-semibold text-[#777280] uppercase tracking-wider">
                Tasks
              </p>
              {filteredTasks.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    navigate(t.blocked ? 'blocker-detail' : 'task-detail', {
                      taskId: t.id,
                    });
                    setBrowseOpen(false);
                    setBrowseQuery('');
                  }}
                  className="w-full px-3 py-2.5 rounded-xl hover:bg-[#F5E8F7] flex items-center justify-between text-left transition cursor-pointer"
                >
                  <span className="text-[13px] font-semibold text-[#141B29]">
                    {t.title}
                  </span>
                  <span className="text-[12px] text-[#605769]">{t.status}</span>
                </button>
              ))}
            </>
          )}
        </div>
      </Modal>

      <ToastStack toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
};
