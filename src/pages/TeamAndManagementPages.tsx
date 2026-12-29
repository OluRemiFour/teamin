import React, { useState } from 'react';
import {
  Activity,
  BarChart3,
  CheckSquare,
  LayoutGrid,
  Users,
} from 'lucide-react';
import { useApp } from '../store/AppContext';
import { AppShell } from '../components/AppShell';
import {
  Avatar,
  Button,
  FloatingInput,
  KpiCard,
  Modal,
  PaginationFooter,
  StatusPill,
} from '../components/ui';

/* ---------------- 1. DEPARTMENT & TEAM ---------------- */
export const TeamPage: React.FC = () => {
  const { members, tasks, inviteMembers, navigate, setBrowseOpen } = useApp();
  const [inviteOpen, setInviteOpen] = useState(false);
  const [emails, setEmails] = useState('adenike@example.com');

  const openBlockers = tasks.filter((t) => t.blocked).length;

  const handleSendInvite = (e: React.FormEvent) => {
    e.preventDefault();
    inviteMembers(emails);
    setInviteOpen(false);
  };

  return (
    <AppShell title="Department team">
      <div className="space-y-6 animate-fade-in">
        {/* Action bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setBrowseOpen(true)}
              className="h-10 px-4 rounded-full bg-white border border-[#EEEAF1] hover:border-[#DDD5DF] flex items-center gap-2 text-[13px] font-medium text-[#4C4654] transition cursor-pointer"
            >
              <LayoutGrid className="w-4 h-4 text-[#605769]" />
              Browse department work
            </button>
            <button
              type="button"
              onClick={() => navigate('attention')}
              className="h-10 px-4 rounded-full bg-white border border-[#EEEAF1] hover:border-[#DDD5DF] flex items-center gap-2 text-[13px] font-semibold text-[#141B29] transition cursor-pointer"
            >
              <Activity className="w-4 h-4 text-[#605769]" />
              Needs attention
            </button>
          </div>
          <Button onClick={() => setInviteOpen(true)}>Invite teammate</Button>
        </div>

        {/* Summary KPIs */}
        <div className="space-y-4">
          <h2 className="text-[20px] font-bold text-[#141B29]">Department summary</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
            <KpiCard
              icon={<Users className="w-5 h-5" />}
              iconBg="#FFF3D6"
              iconColor="#996608"
              title="Team members"
              subtitle={`${members.length} active members`}
            />
            <KpiCard
              icon={<CheckSquare className="w-5 h-5" />}
              iconBg="#E5EEFB"
              iconColor="#3766A5"
              title="Assigned work"
              subtitle="12 tasks today"
              onClick={() => navigate('tasks')}
            />
            <KpiCard
              icon={<BarChart3 className="w-5 h-5" />}
              iconBg="#E1F5E9"
              iconColor="#277B55"
              title="Completed"
              subtitle="6 tasks delivered"
              onClick={() => navigate('insights')}
            />
            <KpiCard
              icon={<Activity className="w-5 h-5" />}
              iconBg="#F5E8F7"
              iconColor="#752092"
              title="Open blocker"
              subtitle={`${openBlockers} needs support`}
              onClick={() => navigate('attention')}
            />
          </div>
        </div>

        {/* Members table */}
        <div className="space-y-4 pt-1">
          <h2 className="text-[20px] font-bold text-[#141B29]">Department members</h2>
          <div className="teamin-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[740px] text-left border-collapse">
                <thead>
                  <tr className="bg-[#FBF9FC] border-b border-[#EEEAF1] text-[11px] font-semibold uppercase tracking-[0.04em] text-[#605769]">
                    <th className="py-3.5 px-5">Member</th>
                    <th className="py-3.5 px-4">Role</th>
                    <th className="py-3.5 px-4">Assigned</th>
                    <th className="py-3.5 px-4">Completed</th>
                    <th className="py-3.5 px-4">Current task</th>
                    <th className="py-3.5 px-5">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {members.map((m, idx) => (
                    <tr
                      key={m.id}
                      className={`border-b border-[#EEEAF1] last:border-b-0 ${
                        idx % 2 === 1 ? 'bg-[#F8F3FA]' : 'bg-white'
                      } hover:bg-[#F5E8F7]/45 transition`}
                    >
                      <td className="py-4 px-5">
                        <div className="flex items-center gap-3">
                          <Avatar
                            initials={m.initials}
                            bg={m.avatarBg}
                            ink={m.avatarInk}
                            size="md"
                          />
                          <div>
                            <p className="text-[14px] font-bold text-[#141B29]">
                              {m.name}
                            </p>
                            <p className="text-[11px] text-[#605769]">{m.department}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-[13px] text-[#4C4654]">{m.role}</td>
                      <td className="py-4 px-4 text-[13px] font-medium text-[#292334]">
                        {m.assigned} tasks
                      </td>
                      <td className="py-4 px-4 text-[13px] font-medium text-[#292334]">
                        {m.completed} of {m.assigned}
                      </td>
                      <td className="py-4 px-4 text-[13px] text-[#292334]">
                        {m.currentTask}
                      </td>
                      <td className="py-4 px-5">
                        <Button
                          variant="soft"
                          size="sm"
                          onClick={() => navigate('workload', { memberId: m.id })}
                        >
                          View workload
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <PaginationFooter
              label={`Showing 1–${members.length} of ${members.length} members`}
            />
          </div>
        </div>
      </div>

      {/* Invite a new teammate modal matching team_02_modal.png */}
      <Modal
        open={inviteOpen}
        onClose={() => setInviteOpen(false)}
        title="Invite a new teammate"
        subtitle="Add the people who will receive assignments in this department."
        maxWidth="max-w-[540px]"
      >
        <form onSubmit={handleSendInvite} className="space-y-4">
          <FloatingInput
            label="Email addresses"
            value={emails}
            onChange={setEmails}
            placeholder="teammate@example.com"
            required
          />
          <p className="text-[12px] text-[#605769]">
            Separate multiple addresses with commas.
          </p>
          <div className="flex items-center justify-end gap-3 pt-4">
            <Button variant="soft" onClick={() => setInviteOpen(false)}>
              Back
            </Button>
            <Button type="submit">Send invite</Button>
          </div>
        </form>
      </Modal>
    </AppShell>
  );
};

/* ---------------- 2. WORKLOAD & SUPPORT ---------------- */
export const WorkloadPage: React.FC = () => {
  const { members, tasks, selectedMemberId, navigate } = useApp();
  const focusMembers = selectedMemberId
    ? members.filter((m) => m.id === selectedMemberId)
    : members;

  return (
    <AppShell title="Workload & support">
      <div className="space-y-6 animate-fade-in">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-[20px] font-bold text-[#141B29]">
              Team capacity overview
            </h2>
            <p className="text-[13px] text-[#605769] mt-0.5">
              Monitor open assignments and step in early where blockers appear.
            </p>
          </div>
          {selectedMemberId && (
            <Button
              variant="soft"
              size="sm"
              onClick={() => navigate('workload', { memberId: '' })}
            >
              Show all members
            </Button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {focusMembers.map((m) => {
            const memberTasks = tasks.filter((t) => t.ownerId === m.id);
            const pct = m.assigned
              ? Math.round((m.completed / m.assigned) * 100)
              : 0;
            const hasBlocker = memberTasks.some((t) => t.blocked);
            return (
              <div key={m.id} className="teamin-card p-6 space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <Avatar
                      initials={m.initials}
                      bg={m.avatarBg}
                      ink={m.avatarInk}
                      size="lg"
                    />
                    <div>
                      <p className="text-[16px] font-bold text-[#141B29]">{m.name}</p>
                      <p className="text-[12px] text-[#605769]">{m.role}</p>
                    </div>
                  </div>
                  <StatusPill status={hasBlocker ? 'Blocked' : 'Upcoming'} />
                </div>

                <div>
                  <div className="flex items-center justify-between text-[12px] font-semibold mb-1.5">
                    <span className="text-[#605769]">Completion</span>
                    <span className="text-[#752092]">{pct}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-[#F0DFF6] overflow-hidden">
                    <div
                      className="h-full bg-[#752092] rounded-full"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <p className="text-[12px] text-[#605769] mt-2">
                    {m.completed} of {m.assigned} assigned tasks completed
                  </p>
                </div>

                <div className="space-y-2 pt-2 border-t border-[#EEEAF1]">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#777280]">
                    Active items
                  </p>
                  {memberTasks.length === 0 ? (
                    <p className="text-[13px] text-[#605769]">No active tasks.</p>
                  ) : (
                    memberTasks.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() =>
                          navigate(t.blocked ? 'blocker-detail' : 'task-detail', {
                            taskId: t.id,
                          })
                        }
                        className="w-full p-2.5 rounded-xl bg-[#FBF9FC] hover:bg-[#F5E8F7] flex items-center justify-between text-left transition cursor-pointer"
                      >
                        <span className="text-[13px] font-semibold text-[#141B29] truncate pr-2">
                          {t.title}
                        </span>
                        <StatusPill status={t.status} />
                      </button>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
};

/* ---------------- 3. PERFORMANCE INSIGHTS ---------------- */
export const InsightsPage: React.FC = () => {
  const { members, tasks } = useApp();
  const weeklyBars = [
    { day: 'Mon', done: 4, total: 5 },
    { day: 'Tue', done: 6, total: 7 },
    { day: 'Wed', done: 5, total: 6 },
    { day: 'Thu', done: 7, total: 8 },
    { day: 'Fri', done: 6, total: 6 },
  ];

  return (
    <AppShell title="Performance insights">
      <div className="space-y-6 animate-fade-in">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          <KpiCard
            icon={<BarChart3 className="w-5 h-5" />}
            iconBg="#F5E8F7"
            iconColor="#752092"
            title="On-time delivery"
            subtitle="82% this month"
          />
          <KpiCard
            icon={<CheckSquare className="w-5 h-5" />}
            iconBg="#E1F5E9"
            iconColor="#277B55"
            title="Tasks completed"
            subtitle={`${6 + tasks.filter((t) => t.status === 'Completed').length} completed`}
          />
          <KpiCard
            icon={<Activity className="w-5 h-5" />}
            iconBg="#FFF3D6"
            iconColor="#996608"
            title="Avg. blocker time"
            subtitle="3.5 hours to resolve"
          />
          <KpiCard
            icon={<Users className="w-5 h-5" />}
            iconBg="#E5EEFB"
            iconColor="#3766A5"
            title="Active members"
            subtitle={`${members.length} contributing`}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-5">
          <div className="teamin-card p-6 sm:p-7">
            <h2 className="text-[18px] font-bold text-[#141B29]">
              Weekly completion trend
            </h2>
            <p className="text-[13px] text-[#605769] mt-0.5 mb-8">
              Completed assignments across the Media Department.
            </p>
            <div className="flex items-end justify-between gap-4 h-[210px] px-2">
              {weeklyBars.map((b) => {
                const hPct = Math.round((b.done / 8) * 100);
                return (
                  <div
                    key={b.day}
                    className="flex-1 flex flex-col items-center gap-2 h-full justify-end"
                  >
                    <span className="text-[11px] font-bold text-[#752092]">
                      {b.done}/{b.total}
                    </span>
                    <div className="w-full max-w-[54px] h-full rounded-xl bg-[#F5E8F7] flex items-end overflow-hidden">
                      <div
                        className="w-full bg-[#752092] rounded-xl transition-all duration-500"
                        style={{ height: `${hPct}%` }}
                      />
                    </div>
                    <span className="text-[12px] font-semibold text-[#605769]">
                      {b.day}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="teamin-card p-6 sm:p-7 space-y-5">
            <h2 className="text-[18px] font-bold text-[#141B29]">Member velocity</h2>
            <div className="space-y-4">
              {members.map((m) => {
                const pct = m.assigned
                  ? Math.round((m.completed / m.assigned) * 100)
                  : 0;
                return (
                  <div key={m.id} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <Avatar
                          initials={m.initials}
                          bg={m.avatarBg}
                          ink={m.avatarInk}
                          size="xs"
                        />
                        <span className="text-[13px] font-bold text-[#141B29]">
                          {m.name}
                        </span>
                      </div>
                      <span className="text-[12px] font-bold text-[#752092]">
                        {pct}%
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-[#F0DFF6] overflow-hidden">
                      <div
                        className="h-full bg-[#752092] rounded-full"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
};
