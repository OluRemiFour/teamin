import React, { useMemo, useState } from 'react';
import {
  Activity,
  BarChart3,
  Bell,
  CheckSquare,
} from 'lucide-react';
import { useApp } from '../store/AppContext';
import { AppShell } from '../components/AppShell';
import {
  Button,
  FloatingInput,
  FloatingSelect,
  KpiCard,
  Modal,
  PaginationFooter,
  PriorityBadge,
  StatusPill,
  TaskIconBadge,
} from '../components/ui';
import { Priority } from '../types';

type TodoTab = 'All items' | 'Today' | 'Upcoming' | 'Completed';

export const TodoListPage: React.FC = () => {
  const { todos, addTodo, toggleTodoDone, navigate } = useApp();
  const [tab, setTab] = useState<TodoTab>('All items');
  const [modalOpen, setModalOpen] = useState(false);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('Tomorrow');
  const [priority, setPriority] = useState<Priority>('Medium');

  const openCount = todos.filter((t) => t.status !== 'Completed').length;
  const dueTodayCount = todos.filter((t) => t.bucket === 'Today').length;
  const highCount = todos.filter((t) => t.priority === 'High').length;
  const completedCount = 11 + todos.filter((t) => t.status === 'Completed').length;

  const filtered = useMemo(() => {
    if (tab === 'All items') return todos;
    if (tab === 'Today') return todos.filter((t) => t.bucket === 'Today');
    if (tab === 'Upcoming') return todos.filter((t) => t.bucket === 'Upcoming');
    return todos.filter((t) => t.status === 'Completed');
  }, [todos, tab]);

  const headings: Record<TodoTab, { top: string; table: string }> = {
    'All items': { top: 'Your personal workload', table: 'Your to-do list' },
    Today: { top: "Today's focus", table: 'Tasks due today' },
    Upcoming: { top: 'Upcoming to-dos', table: 'Upcoming items' },
    Completed: { top: 'Completed to-dos', table: 'Finished items' },
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTodo({
      title: title.trim(),
      description: description.trim(),
      dueLabel: dueDate.trim() || 'Tomorrow',
      priority,
    });
    setTitle('');
    setDescription('');
    setDueDate('Tomorrow');
    setPriority('Medium');
    setModalOpen(false);
  };

  return (
    <AppShell title="My To-do" showBottomUser>
      <div className="space-y-6 animate-fade-in">
        {/* Tabs + CTA row */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {(['All items', 'Today', 'Upcoming', 'Completed'] as TodoTab[]).map(
              (item) => {
                const active = tab === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setTab(item)}
                    className={`h-9 px-4 rounded-full text-[12px] font-semibold transition cursor-pointer ${
                      active
                        ? 'bg-[#F5E8F7] text-[#752092]'
                        : 'bg-white border border-[#EEEAF1] text-[#605769] hover:text-[#141B29]'
                    }`}
                  >
                    {item}
                  </button>
                );
              }
            )}
          </div>
          <Button onClick={() => setModalOpen(true)}>Add to-do</Button>
        </div>

        {/* Workload KPI cards */}
        <div className="space-y-4">
          <h2 className="text-[20px] font-bold text-[#141B29]">{headings[tab].top}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
            <KpiCard
              icon={<CheckSquare className="w-5 h-5" />}
              iconBg="#FFF3D6"
              iconColor="#996608"
              title="Open items"
              subtitle={`${openCount} items need action`}
              onClick={() => setTab('All items')}
            />
            <KpiCard
              icon={<BarChart3 className="w-5 h-5" />}
              iconBg="#E5EEFB"
              iconColor="#3766A5"
              title="Due today"
              subtitle={`${dueTodayCount} items due today`}
              onClick={() => setTab('Today')}
            />
            <KpiCard
              icon={<Activity className="w-5 h-5" />}
              iconBg="#E1F5E9"
              iconColor="#277B55"
              title="High priority"
              subtitle={`${highCount} items marked high`}
            />
            <KpiCard
              icon={<Bell className="w-5 h-5" />}
              iconBg="#F5E8F7"
              iconColor="#752092"
              title="Completed"
              subtitle={`${completedCount} items completed`}
              onClick={() => setTab('Completed')}
            />
          </div>
        </div>

        {/* Table */}
        <div className="space-y-4 pt-1">
          <div className="flex items-center justify-between">
            <h2 className="text-[20px] font-bold text-[#141B29]">
              {headings[tab].table}
            </h2>
            <span className="text-[13px] font-semibold text-[#752092]">
              View all {filtered.length}
            </span>
          </div>

          <div className="teamin-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[740px] text-left border-collapse">
                <thead>
                  <tr className="bg-[#FBF9FC] border-b border-[#EEEAF1] text-[11px] font-semibold uppercase tracking-[0.04em] text-[#605769]">
                    <th className="py-3.5 px-5">To-do</th>
                    <th className="py-3.5 px-4">Priority</th>
                    <th className="py-3.5 px-4">Due date</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-5">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr>
                      <td
                        colSpan={5}
                        className="py-10 text-center text-[14px] text-[#605769]"
                      >
                        No items in this tab yet.
                      </td>
                    </tr>
                  ) : (
                    filtered.map((item) => (
                      <tr
                        key={item.id}
                        className="border-b border-[#EEEAF1] last:border-b-0 bg-white hover:bg-[#F8F3FA]/60 transition"
                      >
                        <td className="py-4 px-5">
                          <button
                            type="button"
                            onClick={() => navigate('todo-detail', { todoId: item.id })}
                            className="flex items-center gap-3 text-left group cursor-pointer"
                          >
                            <TaskIconBadge accent={item.accent} />
                            <div>
                              <p className="text-[14px] font-bold text-[#141B29] group-hover:text-[#752092] transition">
                                {item.title}
                              </p>
                              <p className="text-[12px] text-[#605769] mt-0.5">
                                {item.subtitle}
                              </p>
                            </div>
                          </button>
                        </td>
                        <td className="py-4 px-4">
                          <PriorityBadge priority={item.priority} />
                        </td>
                        <td className="py-4 px-4 text-[13px] font-medium text-[#292334]">
                          {item.dueLabel}
                        </td>
                        <td className="py-4 px-4">
                          <StatusPill status={item.status} />
                        </td>
                        <td className="py-4 px-5">
                          {item.status === 'Completed' ? (
                            <button
                              type="button"
                              onClick={() =>
                                navigate('todo-detail', { todoId: item.id })
                              }
                              className="text-[13px] font-semibold text-[#752092] hover:underline cursor-pointer"
                            >
                              View notes
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => toggleTodoDone(item.id)}
                              className="text-[13px] font-semibold text-[#752092] hover:underline cursor-pointer"
                            >
                              Mark done
                            </button>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            <PaginationFooter
              label={`Showing ${filtered.length === 0 ? 0 : 1}–${filtered.length} of ${filtered.length} to-dos`}
            />
          </div>
        </div>
      </div>

      {/* Add a to-do modal matching todo_02_modal.png */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Add a to-do"
        subtitle="Create a personal action item for your manager workspace."
        maxWidth="max-w-[580px]"
      >
        <form onSubmit={handleAdd} className="space-y-5">
          <FloatingInput
            label="To-do title"
            value={title}
            onChange={setTitle}
            placeholder="Prepare December team update"
            required
          />

          <div className="space-y-1.5">
            <label className="text-[12px] font-semibold text-[#292334]">
              Description (optional)
            </label>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add more context or notes for yourself..."
              className="teamin-input resize-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FloatingInput
              label="Due date"
              value={dueDate}
              onChange={setDueDate}
              placeholder="Select a date"
            />
            <FloatingSelect
              label="Priority"
              value={priority}
              onChange={(v) => setPriority(v as Priority)}
              options={[
                { label: 'High', value: 'High' },
                { label: 'Medium', value: 'Medium' },
                { label: 'Low', value: 'Low' },
              ]}
            />
          </div>

          <p className="text-[12px] text-[#777280]">
            Only you can see and manage this personal to-do.
          </p>

          <div className="flex items-center justify-end gap-3 pt-1">
            <Button variant="soft" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Add to-do</Button>
          </div>
        </form>
      </Modal>
    </AppShell>
  );
};

export const TodoDetailPage: React.FC = () => {
  const { todos, selectedTodoId, toggleTodoDone, navigate } = useApp();
  const item = todos.find((t) => t.id === selectedTodoId) ?? todos[0];

  return (
    <AppShell title="My To-do" showBottomUser>
      <div className="space-y-5 animate-fade-in">
        <nav className="flex items-center gap-2 text-[12px] text-[#605769]">
          <button
            type="button"
            onClick={() => navigate('todo')}
            className="hover:text-[#752092] cursor-pointer"
          >
            My To-do
          </button>
          <span>/</span>
          <span className="text-[#292334] font-medium">{item.title}</span>
        </nav>

        <div>
          <h2 className="text-[26px] font-bold text-[#141B29] tracking-[-0.02em]">
            {item.title}
          </h2>
          <p className="text-[14px] text-[#605769] mt-1">{item.subtitle}</p>
          <div className="mt-3">
            <StatusPill status={item.status} />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="teamin-card p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.04em] text-[#777280] mb-2">
              Due date
            </p>
            <p className="text-[17px] font-bold text-[#141B29]">{item.dueLabel}</p>
          </div>
          <div className="teamin-card p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.04em] text-[#777280] mb-2">
              Priority
            </p>
            <p className="text-[17px] font-bold text-[#141B29]">{item.priority}</p>
          </div>
          <div className="teamin-card p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.04em] text-[#777280] mb-2">
              Status
            </p>
            <p className="text-[17px] font-bold text-[#141B29]">{item.status}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.8fr_1fr] gap-4">
          <div className="teamin-card p-6 min-h-[160px]">
            <h3 className="text-[16px] font-bold text-[#141B29] mb-3">Description</h3>
            <p className="text-[14px] text-[#4C4654] leading-relaxed">
              {item.description}
            </p>
          </div>
          <div className="teamin-card p-6 min-h-[160px]">
            <h3 className="text-[16px] font-bold text-[#141B29] mb-3">Activity</h3>
            <p className="text-[12px] font-bold text-[#752092]">{item.activityLabel}</p>
            <p className="text-[13px] text-[#605769] mt-1">{item.activityDetail}</p>
          </div>
        </div>

        <p className="text-[12px] text-[#777280]">
          Only you can see and manage this personal to-do.
        </p>

        <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
          <Button variant="soft" onClick={() => navigate('todo')}>
            Back to My To-do
          </Button>
          <Button onClick={() => toggleTodoDone(item.id)}>
            {item.status === 'Completed' ? 'Mark as open' : 'Mark as complete'}
          </Button>
        </div>
      </div>
    </AppShell>
  );
};
