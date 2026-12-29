import React, { useRef, useState } from 'react';
import {
  Activity,
  BarChart3,
  Bell,
  Check,
  CheckSquare,
  LayoutGrid,
  UploadCloud,
} from 'lucide-react';
import { useApp } from '../store/AppContext';
import { AppShell } from '../components/AppShell';
import {
  Avatar,
  Button,
  FloatingInput,
  FloatingSelect,
  KpiCard,
  PaginationFooter,
  StatusPill,
  TaskIconBadge,
} from '../components/ui';
import { Priority } from '../types';

/* ---------------- 1. TASK ASSIGNMENTS LIST ---------------- */
export const TaskAssignmentsPage: React.FC = () => {
  const { tasks, members, navigate, setBrowseOpen } = useApp();

  const totalCount = Math.max(12, tasks.length + 9);
  const completedCount = 6 + tasks.filter((t) => t.status === 'Completed').length;
  const atRiskCount = tasks.filter((t) => t.status === 'At risk').length;
  const overdueCount = tasks.filter((t) => t.status === 'Overdue').length;

  return (
    <AppShell title="Task assignments">
      <div className="space-y-6 animate-fade-in">
        {/* Top quick action bar matching SVG */}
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
          <Button onClick={() => navigate('task-create')}>Create task</Button>
        </div>

        {/* Assignment summary */}
        <div className="space-y-4">
          <h2 className="text-[20px] font-bold text-[#141B29]">Assignment summary</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
            <KpiCard
              icon={<CheckSquare className="w-5 h-5" />}
              iconBg="#FFF3D6"
              iconColor="#996608"
              title="Assigned today"
              subtitle={`${totalCount} tasks in total`}
            />
            <KpiCard
              icon={<BarChart3 className="w-5 h-5" />}
              iconBg="#E5EEFB"
              iconColor="#3766A5"
              title="Completed"
              subtitle={`${completedCount} tasks delivered`}
              onClick={() => navigate('insights')}
            />
            <KpiCard
              icon={<Activity className="w-5 h-5" />}
              iconBg="#E1F5E9"
              iconColor="#277B55"
              title="At risk"
              subtitle={`${atRiskCount} deadlines approaching`}
              onClick={() => navigate('attention')}
            />
            <KpiCard
              icon={<Bell className="w-5 h-5" />}
              iconBg="#F5E8F7"
              iconColor="#752092"
              title="Overdue"
              subtitle={`${overdueCount} task past due`}
              onClick={() => navigate('attention')}
            />
          </div>
        </div>

        {/* Priority assignments table */}
        <div className="space-y-4 pt-1">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-[20px] font-bold text-[#141B29]">
              Priority assignments
            </h2>
            <button
              type="button"
              onClick={() => navigate('attention')}
              className="text-[13px] font-semibold text-[#752092] hover:underline cursor-pointer"
            >
              View all {tasks.length}
            </button>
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
                    <th className="py-3.5 px-5">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {tasks.map((task, idx) => {
                    const owner = members.find((m) => m.id === task.ownerId) ?? members[0];
                    return (
                      <tr
                        key={task.id}
                        className={`border-b border-[#EEEAF1] last:border-b-0 ${
                          idx % 2 === 1 ? 'bg-[#F8F3FA]' : 'bg-white'
                        } hover:bg-[#F5E8F7]/45 transition`}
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
                              <p className="text-[13px] font-bold text-[#141B29]">
                                {owner.name}
                              </p>
                              <p className="text-[11px] text-[#605769]">{owner.role}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <button
                            type="button"
                            onClick={() => navigate('task-detail', { taskId: task.id })}
                            className="flex items-center gap-3 text-left group cursor-pointer"
                          >
                            <TaskIconBadge accent={task.accent} />
                            <div>
                              <p className="text-[14px] font-bold text-[#141B29] group-hover:text-[#752092] transition">
                                {task.title}
                              </p>
                              <p className="text-[11px] text-[#605769]">{task.subtitle}</p>
                            </div>
                          </button>
                        </td>
                        <td className="py-4 px-4 text-[13px] text-[#4C4654] font-medium">
                          {task.dueLabel}
                        </td>
                        <td className="py-4 px-4">
                          <StatusPill status={task.status} />
                        </td>
                        <td className="py-4 px-5">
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
                              onClick={() =>
                                navigate('task-detail', { taskId: task.id })
                              }
                            >
                              {task.status === 'At risk' ? 'View queue' : 'View details'}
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
              label={`Showing 1–${tasks.length} of ${tasks.length} tasks`}
            />
          </div>
        </div>
      </div>
    </AppShell>
  );
};

/* ---------------- 2. CREATE AN ASSIGNMENT ---------------- */
export const CreateAssignmentPage: React.FC = () => {
  const { taskDraft, updateTaskDraft, members, navigate } = useApp();
  const fileRef = useRef<HTMLInputElement>(null);
  const owner = members.find((m) => m.id === taskDraft.assigneeId) ?? members[0];

  const handleFile = (file?: File) => {
    if (file) updateTaskDraft({ attachmentName: file.name });
  };

  return (
    <AppShell title="Create an assignment" showBottomUser>
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6 items-start animate-fade-in">
        <div className="teamin-card p-6 sm:p-8 space-y-5">
          <FloatingInput
            label="Task title"
            value={taskDraft.title}
            onChange={(v) => updateTaskDraft({ title: v })}
          />
          <FloatingSelect
            label="Assignee"
            value={taskDraft.assigneeId}
            onChange={(v) => updateTaskDraft({ assigneeId: v })}
            options={members.map((m) => ({ label: m.name, value: m.id }))}
          />
          <FloatingInput
            label="Deadline"
            value={taskDraft.deadline}
            onChange={(v) => updateTaskDraft({ deadline: v })}
          />
          <FloatingSelect
            label="Priority"
            value={taskDraft.priority}
            onChange={(v) => updateTaskDraft({ priority: v as Priority })}
            options={[
              { label: 'High', value: 'High' },
              { label: 'Medium', value: 'Medium' },
              { label: 'Low', value: 'Low' },
            ]}
          />
          <FloatingInput
            label="Expected outcome"
            value={taskDraft.expectedOutcome}
            onChange={(v) => updateTaskDraft({ expectedOutcome: v })}
          />
          <FloatingInput
            label="Checklist"
            value={taskDraft.checklistText}
            onChange={(v) => updateTaskDraft({ checklistText: v })}
          />

          {/* File Dropzone matching SVG */}
          <div
            onClick={() => fileRef.current?.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              handleFile(e.dataTransfer.files[0]);
            }}
            className="rounded-xl border border-dashed border-[#B6BAC1] bg-white hover:bg-[#FBF9FC] hover:border-[#752092] transition p-5 cursor-pointer"
          >
            <input
              ref={fileRef}
              type="file"
              className="hidden"
              onChange={(e) => handleFile(e.target.files?.[0])}
            />
            <p className="text-[11px] font-semibold text-[#4C4654] mb-4">
              Attach file <span className="text-[#777280] font-normal">(if needed)</span>
            </p>
            <div className="flex flex-col items-center justify-center py-6 text-center">
              <UploadCloud className="w-6 h-6 text-[#605769] mb-2" />
              <p className="text-[13px] font-semibold text-[#292334]">
                {taskDraft.attachmentName
                  ? `Selected: ${taskDraft.attachmentName}`
                  : 'Choose a file or drag and drop it here'}
              </p>
              <p className="text-[11px] text-[#777280] mt-1">
                JPEG, PNG, PDF formats, up to 500MB
              </p>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <Button variant="soft" onClick={() => navigate('tasks')}>
              Cancel
            </Button>
            <Button onClick={() => navigate('task-review')}>
              Review assignment
            </Button>
          </div>
        </div>

        {/* Right Assignment owner card */}
        <aside className="teamin-card p-6 space-y-5">
          <h3 className="text-[16px] font-bold text-[#141B29]">Assignment owner</h3>
          <div className="flex items-center gap-3 pb-5 border-b border-[#EEEAF1]">
            <Avatar
              initials={owner.initials}
              bg={owner.avatarBg}
              ink={owner.avatarInk}
              size="lg"
            />
            <div>
              <p className="text-[15px] font-bold text-[#141B29]">{owner.name}</p>
              <p className="text-[13px] text-[#605769]">{owner.role}</p>
            </div>
          </div>
          <div>
            <p className="text-[12px] text-[#777280]">Department</p>
            <p className="text-[15px] font-bold text-[#141B29] mt-1">
              {owner.department}
            </p>
          </div>
        </aside>
      </div>
    </AppShell>
  );
};

/* ---------------- 3. REVIEW ASSIGNMENT ---------------- */
export const ReviewAssignmentPage: React.FC = () => {
  const { taskDraft, members, publishTaskDraft, navigate } = useApp();
  const owner = members.find((m) => m.id === taskDraft.assigneeId) ?? members[0];

  const handleAssign = () => {
    const created = publishTaskDraft();
    navigate('task-detail', { taskId: created.id });
  };

  return (
    <AppShell title="Review assignment">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6 items-start animate-fade-in">
        <div className="teamin-card p-6 sm:p-8 space-y-5">
          <h2 className="text-[22px] font-bold text-[#141B29]">Assignment summary</h2>

          <div className="space-y-4">
            <div>
              <p className="text-[11px] font-semibold text-[#777280]">Task</p>
              <p className="text-[14px] font-medium text-[#141B29] mt-1">
                {taskDraft.title}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold text-[#777280]">Owner and deadline</p>
              <p className="text-[14px] font-medium text-[#141B29] mt-1">
                {owner.name} · {taskDraft.deadline.replace('·', 'at')}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold text-[#777280]">Priority</p>
              <p className="text-[14px] font-medium text-[#141B29] mt-1">
                {taskDraft.priority}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold text-[#777280]">Expected outcome</p>
              <p className="text-[14px] font-medium text-[#141B29] mt-1">
                {taskDraft.expectedOutcome}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold text-[#777280]">Checklist</p>
              <p className="text-[14px] font-medium text-[#141B29] mt-1">
                {taskDraft.checklistText}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4">
            <Button variant="soft" onClick={() => navigate('task-create')}>
              Back to draft
            </Button>
            <Button onClick={handleAssign}>Assign task</Button>
          </div>
        </div>

        <aside className="teamin-card p-6 space-y-5">
          <h3 className="text-[16px] font-bold text-[#141B29]">Assignment owner</h3>
          <div className="flex items-center gap-3 pb-5 border-b border-[#EEEAF1]">
            <Avatar
              initials={owner.initials}
              bg={owner.avatarBg}
              ink={owner.avatarInk}
              size="lg"
            />
            <div>
              <p className="text-[15px] font-bold text-[#141B29]">{owner.name}</p>
              <p className="text-[13px] text-[#605769]">{owner.role}</p>
            </div>
          </div>
          <div>
            <p className="text-[12px] text-[#777280]">Department</p>
            <p className="text-[15px] font-bold text-[#141B29] mt-1">
              {owner.department}
            </p>
          </div>
        </aside>
      </div>
    </AppShell>
  );
};

/* ---------------- 4. ASSIGNMENT DETAILS ---------------- */
export const AssignmentDetailsPage: React.FC = () => {
  const { tasks, selectedTaskId, members, navigate, toggleChecklistItem } = useApp();
  const task = tasks.find((t) => t.id === selectedTaskId) ?? tasks[0];
  const owner = members.find((m) => m.id === task.ownerId) ?? members[0];

  const doneCount = task.checklist.filter((c) => c.done).length;
  const total = task.checklist.length || 1;
  const pct = Math.round((doneCount / total) * 100);
  const nextItem = task.checklist.find((c) => !c.done);

  return (
    <AppShell title="Assignment details" showBottomUser>
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6 items-start animate-fade-in">
        {/* Main Column */}
        <div className="space-y-5">
          {/* Overview */}
          <div className="teamin-card p-6 sm:p-7">
            <p className="text-[10px] font-bold uppercase tracking-[0.06em] text-[#777280] mb-2">
              Assignment overview
            </p>
            <h2 className="text-[22px] sm:text-[24px] font-bold text-[#141B29] tracking-[-0.02em]">
              {task.title}
            </h2>
            <p className="text-[13px] text-[#605769] mt-1.5">{task.expectedOutcome}</p>
            <div className="flex flex-wrap items-center gap-2 mt-4">
              <span className="px-2.5 py-1 rounded-full bg-[#F1F3F6] text-[#4C4654] text-[10px] font-bold uppercase tracking-wider">
                {task.status}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-[#FFF3D6] text-[#996608] text-[10px] font-bold uppercase tracking-wider">
                {task.priority} priority
              </span>
            </div>
          </div>

          {/* Checklist */}
          <div className="teamin-card p-6 sm:p-7">
            <h3 className="text-[18px] font-bold text-[#141B29]">Assignment checklist</h3>
            <p className="text-[12px] text-[#605769] mt-1 mb-4">
              {doneCount} of {task.checklist.length} steps completed
            </p>
            <div className="w-full h-1.5 rounded-full bg-[#F0DFF6] overflow-hidden mb-5">
              <div
                className="h-full bg-[#752092] transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>

            <div className="divide-y divide-[#EEEAF1]">
              {task.checklist.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleChecklistItem(task.id, item.id)}
                  className="w-full py-4 flex items-start gap-3.5 text-left group cursor-pointer"
                >
                  <span
                    className={`w-7 h-7 rounded-lg border flex items-center justify-center text-[12px] font-bold shrink-0 mt-0.5 transition ${
                      item.done
                        ? 'bg-[#752092] border-[#752092] text-white'
                        : 'bg-white border-[#DDD5DF] text-[#777280] group-hover:border-[#752092]'
                    }`}
                  >
                    {item.done ? <Check className="w-3.5 h-3.5" strokeWidth={2.5} /> : idx + 1}
                  </span>
                  <div>
                    <p
                      className={`text-[14px] font-bold transition ${
                        item.done
                          ? 'text-[#777280] line-through'
                          : 'text-[#141B29] group-hover:text-[#752092]'
                      }`}
                    >
                      {item.title}
                    </p>
                    <p className="text-[12px] text-[#605769] mt-0.5">
                      {item.description}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Expected outcome */}
          <div className="teamin-card p-6 sm:p-7">
            <p className="text-[10px] font-bold uppercase tracking-[0.06em] text-[#777280] mb-2">
              Expected outcome
            </p>
            <h3 className="text-[17px] font-bold text-[#141B29]">
              {task.expectedOutcome}
            </h3>
            <p className="text-[13px] text-[#605769] mt-1">{task.outcomeDetail}</p>
          </div>
        </div>

        {/* Right Column */}
        <aside className="space-y-4">
          <div className="teamin-card p-6 space-y-5">
            <h3 className="text-[16px] font-bold text-[#141B29]">Assignment owner</h3>
            <div className="flex items-center gap-3 pb-5 border-b border-[#EEEAF1]">
              <Avatar
                initials={owner.initials}
                bg={owner.avatarBg}
                ink={owner.avatarInk}
                size="lg"
              />
              <div>
                <p className="text-[15px] font-bold text-[#141B29]">{owner.name}</p>
                <p className="text-[13px] text-[#605769]">{owner.role}</p>
              </div>
            </div>
            <div>
              <p className="text-[12px] text-[#777280]">Department</p>
              <p className="text-[15px] font-bold text-[#141B29] mt-1">
                {owner.department}
              </p>
            </div>
          </div>

          <div className="teamin-card p-6 space-y-4">
            <h3 className="text-[16px] font-bold text-[#141B29]">Schedule &amp; status</h3>
            <div className="pb-4 border-b border-[#EEEAF1]">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#777280]">
                Due date
              </p>
              <p className="text-[14px] font-bold text-[#141B29] mt-1">{task.dueFull}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#777280] mb-2">
                Priority
              </p>
              <span className="inline-block px-2.5 py-1 rounded-full bg-[#FFF3D6] text-[#996608] text-[10px] font-bold uppercase tracking-wider">
                {task.priority}
              </span>
            </div>
          </div>

          <div className="teamin-card p-6">
            <h3 className="text-[16px] font-bold text-[#141B29]">Progress</h3>
            <p className="text-[12px] text-[#605769] mt-1">
              {doneCount} of {task.checklist.length} checklist items completed
            </p>
            <p className="text-[22px] font-bold text-[#752092] mt-3 tabular-nums">
              {pct}%
            </p>
            <div className="w-full h-1.5 rounded-full bg-[#F0DFF6] overflow-hidden mt-2">
              <div
                className="h-full bg-[#752092] transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>

          <div className="rounded-2xl bg-[#FBF4FD] border border-[#EBD5F2] p-5">
            <p className="text-[12px] font-bold text-[#752092]">Next step</p>
            <p className="text-[12px] text-[#605769] mt-1 leading-relaxed">
              {nextItem
                ? `${nextItem.title} to move this assignment forward.`
                : 'All steps completed! Ready for final sign-off.'}
            </p>
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <Button variant="soft" onClick={() => navigate('tasks')}>
              All assignments
            </Button>
            <Button onClick={() => navigate('task-edit', { taskId: task.id })}>
              Edit assignment
            </Button>
          </div>
        </aside>
      </div>
    </AppShell>
  );
};

/* ---------------- 5. EDIT ASSIGNMENT ---------------- */
export const EditAssignmentPage: React.FC = () => {
  const { tasks, selectedTaskId, members, updateTaskMeta, navigate } = useApp();
  const task = tasks.find((t) => t.id === selectedTaskId) ?? tasks[0];
  const owner = members.find((m) => m.id === task.ownerId) ?? members[0];

  const [deadline, setDeadline] = useState(
    task.dueFull.includes('4:00') ? task.dueFull : 'Friday, 27 November · 4:00 PM'
  );
  const [priority, setPriority] = useState<Priority>(task.priority);
  const [reason, setReason] = useState('Allow time for final approval.');

  const handleSave = () => {
    updateTaskMeta(task.id, deadline, priority, reason);
    navigate('task-updated', { taskId: task.id });
  };

  return (
    <AppShell title="Edit assignment" showBottomUser>
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6 items-start animate-fade-in">
        <div className="teamin-card p-6 sm:p-8 space-y-5">
          <h2 className="text-[22px] font-bold text-[#141B29]">
            Update deadline and priority
          </h2>
          <div className="space-y-5 max-w-[540px]">
            <FloatingInput
              label="Deadline"
              value={deadline}
              onChange={setDeadline}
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
            <FloatingInput
              label="Reason for change"
              value={reason}
              onChange={setReason}
            />
          </div>
          <div className="flex items-center justify-end gap-3 pt-2">
            <Button
              variant="soft"
              onClick={() => navigate('task-detail', { taskId: task.id })}
            >
              Cancel
            </Button>
            <Button onClick={handleSave}>Save changes</Button>
          </div>
        </div>

        <aside className="teamin-card p-6 space-y-5">
          <h3 className="text-[16px] font-bold text-[#141B29]">Assignment owner</h3>
          <div className="flex items-center gap-3 pb-5 border-b border-[#EEEAF1]">
            <Avatar
              initials={owner.initials}
              bg={owner.avatarBg}
              ink={owner.avatarInk}
              size="lg"
            />
            <div>
              <p className="text-[15px] font-bold text-[#141B29]">{owner.name}</p>
              <p className="text-[13px] text-[#605769]">{owner.role}</p>
            </div>
          </div>
          <div>
            <p className="text-[12px] text-[#777280]">Department</p>
            <p className="text-[15px] font-bold text-[#141B29] mt-1">
              {owner.department}
            </p>
          </div>
        </aside>
      </div>
    </AppShell>
  );
};

/* ---------------- 6. UPDATED ASSIGNMENT CONFIRMATION ---------------- */
export const UpdatedAssignmentPage: React.FC = () => {
  const { tasks, selectedTaskId, members, lastEditReason, navigate } = useApp();
  const task = tasks.find((t) => t.id === selectedTaskId) ?? tasks[0];
  const owner = members.find((m) => m.id === task.ownerId) ?? members[0];

  return (
    <AppShell title="Updated assignment">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6 items-start animate-fade-in">
        <div className="teamin-card p-6 sm:p-8 space-y-4">
          <h2 className="text-[22px] font-bold text-[#141B29]">{task.title}</h2>
          <div>
            <p className="text-[11px] font-semibold text-[#777280]">Owner</p>
            <p className="text-[14px] text-[#141B29] mt-0.5">{owner.name}</p>
          </div>
          <div>
            <p className="text-[11px] font-semibold text-[#777280]">Updated deadline</p>
            <p className="text-[14px] text-[#141B29] mt-0.5">{task.dueFull}</p>
          </div>
          <div>
            <p className="text-[11px] font-semibold text-[#777280]">Activity</p>
            <p className="text-[14px] text-[#141B29] mt-0.5">
              Manager updated deadline to {task.dueFull}. {lastEditReason}
            </p>
          </div>
          <div className="pt-2">
            <Button onClick={() => navigate('tasks')}>All assignments</Button>
          </div>
        </div>

        <aside className="teamin-card p-6 space-y-5">
          <h3 className="text-[16px] font-bold text-[#141B29]">Assignment owner</h3>
          <div className="flex items-center gap-3 pb-5 border-b border-[#EEEAF1]">
            <Avatar
              initials={owner.initials}
              bg={owner.avatarBg}
              ink={owner.avatarInk}
              size="lg"
            />
            <div>
              <p className="text-[15px] font-bold text-[#141B29]">{owner.name}</p>
              <p className="text-[13px] text-[#605769]">{owner.role}</p>
            </div>
          </div>
          <div>
            <p className="text-[12px] text-[#777280]">Department</p>
            <p className="text-[15px] font-bold text-[#141B29] mt-1">
              {owner.department}
            </p>
          </div>
        </aside>
      </div>
    </AppShell>
  );
};
