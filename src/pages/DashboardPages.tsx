import React, { useMemo, useState } from 'react';
import {
  Activity,
  BarChart3,
  Bell,
  CheckSquare,
  Plus,
  Search,
} from 'lucide-react';
import { useApp } from '../store/AppContext';
import { AppShell } from '../components/AppShell';
import {
  Avatar,
  Button,
  KpiCard,
  Modal,
  PaginationFooter,
  StatusPill,
  TaskIconBadge,
} from '../components/ui';

/* ---------------- 1. DEPARTMENT OVERVIEW ---------------- */
export const DashboardOverviewPage: React.FC = () => {
  const { profile, tasks, members, navigate } = useApp();

  const totalCount = Math.max(12, tasks.length + 9);
  const completedCount = 6 + tasks.filter((t) => t.status === 'Completed').length;
  const atRiskCount = tasks.filter((t) => t.status === 'At risk').length;
  const overdueCount = tasks.filter((t) => t.status === 'Overdue').length;

  const attentionRows = tasks.filter(
    (t) => t.status === 'Overdue' || t.status === 'At risk'
  );
  const displayRows = attentionRows.length > 0 ? attentionRows : tasks.slice(0, 3);

  return (
    <AppShell title="Department overview">
      <div className="space-y-6 animate-fade-in">
        {/* Greeting row */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-[20px] sm:text-[22px] font-bold text-[#141B29] tracking-[-0.02em]">
            Welcome back, {profile.firstName}
          </h2>
          <Button onClick={() => navigate('task-create')}>Create Task</Button>
        </div>

        {/* 4 KPI cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
          <KpiCard
            icon={<CheckSquare className="w-5 h-5" />}
            iconBg="#FFF3D6"
            iconColor="#996608"
            title="Assigned tasks"
            subtitle={`${totalCount} across the department`}
            onClick={() => navigate('tasks')}
          />
          <KpiCard
            icon={<BarChart3 className="w-5 h-5" />}
            iconBg="#E5EEFB"
            iconColor="#3766A5"
            title="Completed"
            subtitle={`${completedCount} of ${totalCount} tasks`}
            onClick={() => navigate('insights')}
          />
          <KpiCard
            icon={<Activity className="w-5 h-5" />}
            iconBg="#E1F5E9"
            iconColor="#277B55"
            title="At risk"
            subtitle={`${atRiskCount} tasks due today`}
            onClick={() => navigate('attention')}
          />
          <KpiCard
            icon={<Bell className="w-5 h-5" />}
            iconBg="#F5E8F7"
            iconColor="#752092"
            title="Overdue"
            subtitle={`${overdueCount} awaiting a decision`}
            onClick={() => navigate('attention')}
          />
        </div>

        {/* Needs your attention header */}
        <div className="pt-2 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-[20px] sm:text-[22px] font-bold text-[#141B29] tracking-[-0.02em]">
              Needs your attention
            </h2>
            <Button variant="soft" size="sm" onClick={() => navigate('attention')}>
              View all
            </Button>
          </div>

          <div className="teamin-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-left border-collapse">
                <thead>
                  <tr className="bg-[#FBF9FC] border-b border-[#EEEAF1] text-[11px] font-semibold uppercase tracking-[0.04em] text-[#605769]">
                    <th className="py-3.5 px-5">Owner</th>
                    <th className="py-3.5 px-4">Task</th>
                    <th className="py-3.5 px-4">Due</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-5 text-right sm:text-left">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {displayRows.slice(0, 5).map((task, idx) => {
                    const owner = members.find((m) => m.id === task.ownerId) ?? members[0];
                    const isAlt = idx % 2 === 1;
                    return (
                      <tr
                        key={task.id}
                        className={`border-b border-[#EEEAF1] last:border-b-0 transition ${
                          isAlt ? 'bg-[#F8F3FA]' : 'bg-white'
                        } hover:bg-[#F5E8F7]/45`}
                      >
                        <td className="py-4 px-5">
                          <div className="flex items-center gap-3">
                            <Avatar
                              initials={owner.initials}
                              bg={owner.avatarBg}
                              ink={owner.avatarInk}
                              size="sm"
                            />
                            <div>
                              <p className="text-[13px] font-bold text-[#141B29] leading-tight">
                                {owner.name}
                              </p>
                              <p className="text-[11px] text-[#605769] mt-0.5">
                                {owner.role}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-3">
                            <TaskIconBadge accent={task.accent} />
                            <div>
                              <p className="text-[14px] font-bold text-[#141B29] leading-tight">
                                {task.title}
                              </p>
                              <p className="text-[11px] text-[#605769] mt-0.5">
                                {task.subtitle}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-4 text-[13px] text-[#4C4654] font-medium">
                          {task.dueLabel}
                        </td>
                        <td className="py-4 px-4">
                          <StatusPill status={task.status} />
                        </td>
                        <td className="py-4 px-5 text-right sm:text-left">
                          {task.blocked || task.status === 'Overdue' ? (
                            <Button
                              variant="soft"
                              size="sm"
                              onClick={() =>
                                navigate('blocker-detail', { taskId: task.id })
                              }
                            >
                              Review blocker
                            </Button>
                          ) : (
                            <Button
                              variant="soft"
                              size="sm"
                              onClick={() => navigate('attention')}
                            >
                              View queue
                            </Button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <PaginationFooter
              label={`Showing 1–${displayRows.length} of ${displayRows.length} tasks`}
            />
          </div>
        </div>
      </div>
    </AppShell>
  );
};

/* ---------------- 2. TASKS NEEDING ATTENTION ---------------- */
export const AttentionQueuePage: React.FC = () => {
  const { tasks, members, navigate } = useApp();
  const [filter, setFilter] = useState<'All' | 'Overdue' | 'At risk'>('All');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<'urgency' | 'title'>('urgency');

  const queue = useMemo(() => {
    const base = tasks.filter(
      (t) => t.status === 'Overdue' || t.status === 'At risk' || t.blocked
    );
    const filtered = base.filter((t) => {
      if (filter !== 'All' && t.status !== filter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        const owner = members.find((m) => m.id === t.ownerId);
        return (
          t.title.toLowerCase().includes(q) ||
          (t.blockerTitle || '').toLowerCase().includes(q) ||
          (owner?.name || '').toLowerCase().includes(q)
        );
      }
      return true;
    });
    if (sortBy === 'title') {
      return [...filtered].sort((a, b) => a.title.localeCompare(b.title));
    }
    return [...filtered].sort((a, b) =>
      a.status === 'Overdue' && b.status !== 'Overdue' ? -1 : 1
    );
  }, [tasks, members, filter, search, sortBy]);

  return (
    <AppShell title="Tasks needing attention">
      <div className="space-y-5 animate-fade-in">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <h2 className="text-[20px] sm:text-[22px] font-bold text-[#141B29]">
              Attention queue
            </h2>
            <span className="inline-flex items-center justify-center min-w-[26px] h-6 px-2 rounded-lg bg-[#F5E8F7] text-[#752092] text-[12px] font-bold">
              {queue.length}
            </span>
          </div>
          <Button onClick={() => navigate('task-create')}>
            <Plus className="w-4 h-4" />
            Create task
          </Button>
        </div>

        <div className="teamin-card overflow-hidden">
          {/* Toolbar */}
          <div className="p-4 sm:p-5 flex flex-wrap items-center gap-3 border-b border-[#EEEAF1]">
            <div className="inline-flex p-1 rounded-xl bg-[#F1F3F6]">
              {(['All', 'Overdue', 'At risk'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`h-8 px-4 rounded-lg text-[12px] font-semibold transition cursor-pointer ${
                    filter === tab
                      ? 'bg-white text-[#141B29] shadow-xs'
                      : 'text-[#605769] hover:text-[#141B29]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="relative flex-1 min-w-[200px]">
              <Search className="w-4 h-4 text-[#8C8695] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search tasks or owners..."
                className="w-full h-10 pl-9 pr-4 rounded-xl border border-[#E5E1E8] text-[13px] outline-none focus:border-[#752092] focus:ring-2 focus:ring-[#752092]/12"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'urgency' | 'title')}
              className="h-10 px-3.5 rounded-xl border border-[#E5E1E8] bg-white text-[13px] font-medium text-[#292334] outline-none cursor-pointer"
            >
              <option value="urgency">Sort by</option>
              <option value="title">Title (A–Z)</option>
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left border-collapse">
              <thead>
                <tr className="bg-[#FBF9FC] border-b border-[#EEEAF1] text-[12px] font-semibold text-[#605769]">
                  <th className="py-3.5 px-5">Task owner</th>
                  <th className="py-3.5 px-4">Task</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4">Due</th>
                  <th className="py-3.5 px-5">Next step</th>
                </tr>
              </thead>
              <tbody>
                {queue.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-12 text-center text-[14px] text-[#605769]">
                      No tasks match your current filter. Great job keeping the queue clear!
                    </td>
                  </tr>
                ) : (
                  queue.map((task) => {
                    const owner = members.find((m) => m.id === task.ownerId) ?? members[0];
                    const taskHeading =
                      task.id === 'sunday-flyer'
                        ? 'Approve Sunday flyer copy'
                        : task.id === 'announcement-slides'
                          ? 'Prepare announcement slides'
                          : task.id === 'rehearsal-photos'
                            ? 'Export rehearsal photos'
                            : task.title;
                    const taskDesc =
                      task.blockerTitle ||
                      task.activity[0]?.title ||
                      task.expectedOutcome;
                    return (
                      <tr
                        key={task.id}
                        className="border-b border-[#EEEAF1] last:border-b-0 hover:bg-[#F8F3FA]/60 transition"
                      >
                        <td className="py-5 px-5">
                          <div className="flex items-center gap-3">
                            <Avatar
                              initials={owner.initials}
                              bg={owner.avatarBg}
                              ink={owner.avatarInk}
                              size="md"
                            />
                            <div>
                              <p className="text-[14px] font-bold text-[#141B29] leading-tight">
                                {owner.name}
                              </p>
                              <p className="text-[12px] text-[#605769] mt-0.5">
                                {owner.role}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="py-5 px-4">
                          <button
                            type="button"
                            onClick={() =>
                              navigate(task.blocked ? 'blocker-detail' : 'task-detail', {
                                taskId: task.id,
                              })
                            }
                            className="text-left group cursor-pointer"
                          >
                            <p className="text-[15px] font-bold text-[#141B29] group-hover:text-[#752092] transition">
                              {taskHeading}
                            </p>
                            <p className="text-[12px] text-[#605769] mt-0.5">
                              {taskDesc}
                            </p>
                          </button>
                        </td>
                        <td className="py-5 px-4">
                          <StatusPill status={task.status} />
                        </td>
                        <td className="py-5 px-4">
                          {task.dueLabel.includes(',') ? (
                            <div>
                              <p className="text-[14px] font-bold text-[#141B29]">
                                {task.dueLabel.split(',')[0]}
                              </p>
                              <p className="text-[12px] text-[#605769]">
                                {task.dueLabel.split(',')[1]?.trim()}
                              </p>
                            </div>
                          ) : (
                            <span className="text-[14px] font-bold text-[#141B29]">
                              {task.dueLabel}
                            </span>
                          )}
                        </td>
                        <td className="py-5 px-5">
                          {task.blocked || task.status === 'Overdue' ? (
                            <Button
                              size="sm"
                              onClick={() =>
                                navigate('blocker-detail', { taskId: task.id })
                              }
                            >
                              Review blocker
                            </Button>
                          ) : (
                            <button
                              type="button"
                              onClick={() =>
                                navigate('task-detail', { taskId: task.id })
                              }
                              className="text-[13px] font-semibold text-[#141B29] hover:text-[#752092] cursor-pointer"
                            >
                              {task.nextStepLabel || 'View task'}
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
          <PaginationFooter
            label={`Showing ${queue.length === 0 ? 0 : 1}–${queue.length} of ${queue.length} tasks`}
          />
        </div>
      </div>
    </AppShell>
  );
};

/* ---------------- 3. BLOCKER DETAIL ---------------- */
export const BlockerDetailPage: React.FC = () => {
  const { tasks, selectedTaskId, members, navigate, resolveBlocker } = useApp();
  const [respondOpen, setRespondOpen] = useState(false);
  const [responseNote, setResponseNote] = useState(
    'Confirmed final Sunday service time is 9:00 AM with media lead. Ready for flyer approval.'
  );

  const task =
    tasks.find((t) => t.id === selectedTaskId) ??
    tasks.find((t) => t.blocked) ??
    tasks[0];
  const owner = members.find((m) => m.id === task.ownerId) ?? members[0];
  const heading =
    task.id === 'sunday-flyer' ? 'Approve Sunday flyer copy' : task.title;

  return (
    <AppShell title={heading}>
      <div className="space-y-5 animate-fade-in">
        {/* Breadcrumb */}
        <nav className="flex flex-wrap items-center gap-2 text-[12px] text-[#605769]">
          <button
            type="button"
            onClick={() => navigate('overview')}
            className="hover:text-[#752092] cursor-pointer"
          >
            Department overview
          </button>
          <span>/</span>
          <button
            type="button"
            onClick={() => navigate('attention')}
            className="hover:text-[#752092] cursor-pointer"
          >
            Tasks needing attention
          </button>
          <span>/</span>
          <span className="text-[#292334] font-medium">Task details</span>
        </nav>

        {/* Status pills */}
        <div className="flex flex-wrap items-center gap-2">
          <StatusPill status={task.status} />
          {task.blocked && <StatusPill status="Blocked" />}
        </div>

        {/* 3 Meta cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="teamin-card p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.04em] text-[#777280] mb-3">
              Owner
            </p>
            <div className="flex items-center gap-3">
              <Avatar
                initials={owner.initials}
                bg={owner.avatarBg}
                ink={owner.avatarInk}
                size="md"
              />
              <div>
                <p className="text-[15px] font-bold text-[#141B29]">{owner.name}</p>
                <p className="text-[12px] text-[#605769]">
                  {owner.role} · {owner.department}
                </p>
              </div>
            </div>
          </div>

          <div className="teamin-card p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.04em] text-[#777280] mb-3">
              Due date
            </p>
            <p className="text-[18px] font-bold text-[#141B29]">{task.dueFull}</p>
            {task.status === 'Overdue' && (
              <span className="inline-block mt-2 px-2.5 py-0.5 rounded-full bg-[#FBE7EA] text-[#AB4552] text-[10px] font-bold uppercase tracking-wider">
                Overdue
              </span>
            )}
          </div>

          <div className="teamin-card p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.04em] text-[#777280] mb-3">
              Priority
            </p>
            <p className="text-[18px] font-bold text-[#141B29]">{task.priority}</p>
            <p className="text-[12px] text-[#605769] mt-1">
              {task.blocked ? 'Requires manager attention' : 'On track for delivery'}
            </p>
          </div>
        </div>

        {/* Blocker card + Recommended next step */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-4">
          <div className="rounded-2xl bg-[#FFF9EB] border border-[#FFE3B3] p-6">
            <span className="inline-block px-2.5 py-1 rounded-full bg-[#FFEFC9] text-[#996608] text-[10px] font-bold uppercase tracking-wider mb-3">
              {task.blocked ? 'Blocked' : 'Resolved'}
            </span>
            <h2 className="text-[20px] font-bold text-[#141B29]">
              {task.blockerTitle || 'No active blockers'}
            </h2>
            <p className="text-[14px] text-[#4C4654] mt-2">
              {task.blocked
                ? task.blockerDetail
                : 'This blocker has been cleared and the task is ready to proceed.'}
            </p>
            {task.blocked && (
              <p className="text-[12px] font-semibold text-[#996608] mt-6">
                {task.blockerNote ||
                  'Approval is paused until the missing service detail is confirmed.'}
              </p>
            )}
          </div>

          <div className="rounded-2xl bg-[#FBF4FD] border border-[#EBD5F2] p-6 flex flex-col justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.04em] text-[#752092] mb-3">
                Recommended next step
              </p>
              <h3 className="text-[18px] font-bold text-[#141B29]">
                {task.recommendedStep || 'Confirm the final service time'}
              </h3>
              <p className="text-[13px] text-[#605769] mt-2 leading-relaxed">
                {task.recommendedDetail ||
                  'Check with the media lead, then update the flyer copy so it can move to approval.'}
              </p>
            </div>
            <p className="text-[12px] font-bold text-[#752092] mt-6">
              {task.blocked
                ? 'This will clear the current blocker.'
                : 'Blocker cleared — ready for approval.'}
            </p>
          </div>
        </div>

        {/* Activity Card */}
        <div className="teamin-card p-6">
          <h3 className="text-[17px] font-bold text-[#141B29] mb-4">Activity</h3>
          <div className="space-y-4">
            {task.activity.map((ev) => (
              <div key={ev.id} className="space-y-2">
                <p className="text-[10px] font-bold uppercase tracking-[0.06em] text-[#777280]">
                  {ev.timestamp}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <Avatar
                      initials={ev.initials}
                      bg={owner.avatarBg}
                      ink={owner.avatarInk}
                      size="sm"
                    />
                    <div>
                      <p className="text-[14px] font-bold text-[#141B29]">{ev.title}</p>
                      <p className="text-[12px] text-[#605769]">{ev.detail}</p>
                    </div>
                  </div>
                  {ev.tag && (
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider ${
                        ev.tag === 'RESOLVED' ? 'text-[#277B55]' : 'text-[#996608]'
                      }`}
                    >
                      {ev.tag}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer actions */}
        <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
          <Button variant="soft" onClick={() => navigate('attention')}>
            See all tasks needing attention
          </Button>
          {task.blocked && (
            <Button onClick={() => setRespondOpen(true)}>
              Respond to blocker
            </Button>
          )}
        </div>
      </div>

      {/* Respond to blocker modal */}
      <Modal
        open={respondOpen}
        onClose={() => setRespondOpen(false)}
        title="Respond to blocker"
        subtitle={`Share the missing decision or update to unblock ${owner.name}.`}
      >
        <div className="space-y-4">
          <div className="teamin-field">
            <label className="teamin-field-label">Manager response</label>
            <textarea
              rows={4}
              value={responseNote}
              onChange={(e) => setResponseNote(e.target.value)}
              className="teamin-input resize-none"
            />
          </div>
          <div className="flex items-center justify-end gap-3 pt-2">
            <Button variant="soft" onClick={() => setRespondOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                resolveBlocker(task.id, responseNote);
                setRespondOpen(false);
              }}
            >
              Confirm &amp; clear blocker
            </Button>
          </div>
        </div>
      </Modal>
    </AppShell>
  );
};
