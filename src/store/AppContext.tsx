import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  AppRoute,
  AuthView,
  DeliverySchedule,
  NotificationItem,
  OnboardingState,
  Priority,
  TaskAssignment,
  TaskDraft,
  TeamMember,
  ToastMessage,
  TodoItem,
  UserProfile,
} from '../types';
import {
  initialMembers,
  initialNotifications,
  initialOnboarding,
  initialProfile,
  initialTasks,
  initialTodos,
} from '../data/seed';

interface AppContextValue {
  route: AppRoute;
  authView: AuthView;
  navigate: (route: AppRoute, options?: { taskId?: string; todoId?: string; memberId?: string }) => void;
  setAuthView: (view: AuthView) => void;
  isAuthenticated: boolean;
  login: (email?: string, skipOnboarding?: boolean) => void;
  register: (fullName: string, email: string) => void;
  logout: () => void;

  profile: UserProfile;
  updateProfile: (fullName: string, role: string) => void;
  updateAvatar: (url: string | null) => void;

  deliverySchedule: DeliverySchedule;
  setDeliverySchedule: (s: DeliverySchedule) => void;
  prefsSavedBanner: boolean;
  setPrefsSavedBanner: (v: boolean) => void;

  onboarding: OnboardingState;
  updateOnboarding: (patch: Partial<OnboardingState>) => void;
  onboardingStep: number; // 1..5 (5 = complete)
  setOnboardingStep: (s: number) => void;
  completeOnboarding: () => void;

  members: TeamMember[];
  inviteMembers: (rawEmails: string) => number;
  selectedMemberId: string | null;

  tasks: TaskAssignment[];
  selectedTaskId: string;
  taskDraft: TaskDraft;
  updateTaskDraft: (patch: Partial<TaskDraft>) => void;
  publishTaskDraft: () => TaskAssignment;
  toggleChecklistItem: (taskId: string, itemId: string) => void;
  updateTaskMeta: (taskId: string, deadline: string, priority: Priority, reason: string) => void;
  resolveBlocker: (taskId: string, note: string) => void;
  lastEditReason: string;

  todos: TodoItem[];
  selectedTodoId: string;
  addTodo: (input: { title: string; description: string; dueLabel: string; priority: Priority }) => TodoItem;
  toggleTodoDone: (id: string) => void;

  notifications: NotificationItem[];
  markAllNotificationsRead: () => void;
  unreadCount: number;

  toasts: ToastMessage[];
  pushToast: (toast: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: string) => void;

  browseOpen: boolean;
  setBrowseOpen: (open: boolean) => void;
  resetDemoData: () => void;
}

const STORAGE_KEY = 'teamin_webapp_state_v1';

const defaultDraft: TaskDraft = {
  title: 'Prepare December announcement',
  assigneeId: 'bola',
  deadline: 'Friday, 27 November · 2:00 PM',
  priority: 'High',
  expectedOutcome: 'A publication-ready announcement with approved service details.',
  checklistText: 'Confirm service details · Draft copy · Submit for approval',
  attachmentName: undefined,
};

const AppContext = createContext<AppContextValue | null>(null);

function loadPersisted() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const persisted = useMemo(() => loadPersisted(), []);

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(
    persisted?.isAuthenticated ?? false
  );
  const [route, setRoute] = useState<AppRoute>(
    persisted?.isAuthenticated ? persisted?.route || 'overview' : 'auth'
  );
  const [authView, setAuthView] = useState<AuthView>('signin');

  const [profile, setProfile] = useState<UserProfile>(persisted?.profile ?? initialProfile);
  const [deliverySchedule, setDeliverySchedule] = useState<DeliverySchedule>(
    persisted?.deliverySchedule ?? 'digest'
  );
  const [prefsSavedBanner, setPrefsSavedBanner] = useState(false);

  const [onboarding, setOnboarding] = useState<OnboardingState>(
    persisted?.onboarding ?? initialOnboarding
  );
  const [onboardingStep, setOnboardingStep] = useState<number>(1);

  const [members, setMembers] = useState<TeamMember[]>(persisted?.members ?? initialMembers);
  const [selectedMemberId, setSelectedMemberId] = useState<string | null>(null);

  const [tasks, setTasks] = useState<TaskAssignment[]>(persisted?.tasks ?? initialTasks);
  const [selectedTaskId, setSelectedTaskId] = useState<string>(
    persisted?.tasks?.[0]?.id ?? 'sunday-flyer'
  );
  const [taskDraft, setTaskDraft] = useState<TaskDraft>(defaultDraft);
  const [lastEditReason, setLastEditReason] = useState<string>('Allow time for final approval.');

  const [todos, setTodos] = useState<TodoItem[]>(persisted?.todos ?? initialTodos);
  const [selectedTodoId, setSelectedTodoId] = useState<string>(
    persisted?.todos?.[0]?.id ?? 'todo-1'
  );

  const [notifications, setNotifications] = useState<NotificationItem[]>(
    persisted?.notifications ?? initialNotifications
  );

  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [browseOpen, setBrowseOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          isAuthenticated,
          route: route === 'auth' ? 'overview' : route,
          profile,
          deliverySchedule,
          onboarding,
          members,
          tasks,
          todos,
          notifications,
        })
      );
    } catch {
      // ignore storage quota errors
    }
  }, [isAuthenticated, route, profile, deliverySchedule, onboarding, members, tasks, todos, notifications]);

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const pushToast = (toast: Omit<ToastMessage, 'id'>) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-2), { ...toast, id }]);
    window.setTimeout(() => {
      dismissToast(id);
    }, 5200);
  };

  const navigate = (
    next: AppRoute,
    options?: { taskId?: string; todoId?: string; memberId?: string }
  ) => {
    if (options?.taskId) setSelectedTaskId(options.taskId);
    if (options?.todoId) setSelectedTodoId(options.todoId);
    if (options?.memberId !== undefined) setSelectedMemberId(options.memberId);
    if (next !== 'settings') setPrefsSavedBanner(false);
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const login = (email?: string, skipOnboarding = false) => {
    if (email && email.trim()) {
      setProfile((p) => ({ ...p, email: email.trim() }));
    }
    setIsAuthenticated(true);
    if (skipOnboarding) {
      setRoute('overview');
    } else {
      setOnboardingStep(1);
      setRoute('onboarding');
    }
  };

  const register = (fullName: string, email: string) => {
    const cleaned = fullName.trim() || 'Adenike Awoyinka';
    const parts = cleaned.split(/\s+/);
    const initials = parts
      .slice(0, 2)
      .map((s) => s[0]?.toUpperCase() ?? '')
      .join('');
    setProfile((p) => ({
      ...p,
      fullName: cleaned,
      firstName: parts[0] || cleaned,
      initials: initials || 'AA',
      email: email.trim() || p.email,
    }));
    setIsAuthenticated(true);
    setOnboardingStep(1);
    setRoute('onboarding');
  };

  const logout = () => {
    setIsAuthenticated(false);
    setAuthView('signin');
    setRoute('auth');
    setBrowseOpen(false);
  };

  const updateProfile = (fullName: string, role: string) => {
    const cleaned = fullName.trim() || profile.fullName;
    const parts = cleaned.split(/\s+/);
    const initials = parts
      .slice(0, 2)
      .map((s) => s[0]?.toUpperCase() ?? '')
      .join('');
    setProfile((p) => ({
      ...p,
      fullName: cleaned,
      firstName: parts[0] || cleaned,
      initials: initials || p.initials,
      role: role.trim() || p.role,
    }));
  };

  const updateAvatar = (url: string | null) => {
    setProfile((p) => ({ ...p, avatarUrl: url }));
  };

  const updateOnboarding = (patch: Partial<OnboardingState>) => {
    setOnboarding((prev) => ({ ...prev, ...patch }));
  };

  const completeOnboarding = () => {
    setProfile((p) => ({
      ...p,
      workspace: onboarding.departmentName.trim() || p.workspace,
      departmentDescription: onboarding.description.trim() || p.departmentDescription,
    }));
    setIsAuthenticated(true);
    setRoute('overview');
  };

  const inviteMembers = (rawEmails: string): number => {
    const emails = rawEmails
      .split(',')
      .map((e) => e.trim())
      .filter((e) => e && e.includes('@'));
    if (emails.length === 0) return 0;

    const palette = [
      { bg: '#F0DFF6', ink: '#292334' },
      { bg: '#E5EEFB', ink: '#292334' },
      { bg: '#FFF3D6', ink: '#292334' },
      { bg: '#E1F5E9', ink: '#292334' },
    ];
    let addedCount = 0;
    const newOnes: TeamMember[] = [];
    emails.forEach((email, idx) => {
      if (members.some((m) => m.email.toLowerCase() === email.toLowerCase())) return;
      const local = email.split('@')[0].replace(/[._-]+/g, ' ');
      const cap = local
        .split(' ')
        .filter(Boolean)
        .map((w) => w[0].toUpperCase() + w.slice(1))
        .join(' ');
      const initials = (cap[0] || 'T') + (cap.split(' ')[1]?.[0] || cap[1] || '').toUpperCase();
      const swatch = palette[(members.length + idx) % palette.length];
      newOnes.push({
        id: `member-${Date.now()}-${idx}`,
        name: cap.split(' ')[0] || cap,
        fullName: cap,
        initials: initials || 'TM',
        email,
        role: 'Team member',
        department: profile.workspace,
        assigned: 0,
        completed: 0,
        currentTask: 'Pending onboarding',
        avatarBg: swatch.bg,
        avatarInk: swatch.ink,
        status: 'Pending',
      });
      addedCount += 1;
    });

    if (newOnes.length > 0) {
      setMembers((prev) => [...prev, ...newOnes]);
    }
    pushToast({
      title: 'Invitation sent',
      description: `Invite sent to ${emails[0]}${emails.length > 1 ? ` and ${emails.length - 1} more` : ''}.`,
      tone: 'success',
      actionLabel: 'View team',
      onAction: () => navigate('team'),
    });
    return addedCount || emails.length;
  };

  const updateTaskDraft = (patch: Partial<TaskDraft>) => {
    setTaskDraft((prev) => ({ ...prev, ...patch }));
  };

  const publishTaskDraft = (): TaskAssignment => {
    const owner = members.find((m) => m.id === taskDraft.assigneeId) ?? members[0];
    const items = taskDraft.checklistText
      .split(/[·,\n]/)
      .map((s) => s.trim())
      .filter(Boolean);

    const id = `task-${Date.now()}`;
    const newTask: TaskAssignment = {
      id,
      title: taskDraft.title.trim() || 'Untitled assignment',
      subtitle: 'Assigned task',
      ownerId: owner.id,
      dueLabel: taskDraft.deadline.includes('·')
        ? taskDraft.deadline.split('·')[1].trim()
        : taskDraft.deadline,
      dueFull: taskDraft.deadline || 'Friday, 27 November · 2:00 PM',
      status: 'Upcoming',
      priority: taskDraft.priority,
      expectedOutcome:
        taskDraft.expectedOutcome.trim() || 'A publication-ready deliverable.',
      outcomeDetail:
        'The assignment is ready to publish once all checklist steps are completed and approved.',
      attachmentName: taskDraft.attachmentName,
      checklist: (items.length ? items : ['Confirm requirements', 'Draft deliverable', 'Submit for approval']).map(
        (label, idx) => ({
          id: `${id}-c-${idx}`,
          title: label,
          description:
            idx === 0
              ? 'Confirm the final service details before drafting.'
              : idx === 1
                ? 'Prepare the draft for manager review.'
                : 'Send the final version for approval.',
          done: false,
        })
      ),
      accent: 'purple',
      nextStepLabel: 'View details',
      activity: [
        {
          id: `ev-${Date.now()}`,
          actor: profile.firstName,
          initials: profile.initials,
          title: `Task assigned to ${owner.name}`,
          detail: `${taskDraft.title} was added to ${profile.workspace}.`,
          timestamp: 'JUST NOW',
        },
      ],
    };

    setTasks((prev) => [newTask, ...prev]);
    setSelectedTaskId(id);
    setNotifications((prev) => [
      {
        id: `n-${Date.now()}`,
        group: 'Wednesday, 25 November 2026',
        time: 'Just now',
        initials: owner.initials,
        avatarBg: owner.avatarBg,
        avatarInk: owner.avatarInk,
        title: `Task assigned to ${owner.name}`,
        description: `${newTask.title} was added to the department's assignments.`,
        actionLabel: 'View assignment',
        targetRoute: 'task-detail',
        targetId: id,
        read: false,
      },
      ...prev,
    ]);
    pushToast({
      title: 'Task assigned',
      description: `${owner.name}'s task is due ${newTask.dueFull}.`,
      tone: 'success',
      actionLabel: 'View details',
      onAction: () => navigate('task-detail', { taskId: id }),
      secondaryLabel: 'Workspace',
      onSecondary: () => navigate('tasks'),
    });
    return newTask;
  };

  const toggleChecklistItem = (taskId: string, itemId: string) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== taskId) return t;
        const nextList = t.checklist.map((c) =>
          c.id === itemId ? { ...c, done: !c.done } : c
        );
        const allDone = nextList.every((c) => c.done);
        return {
          ...t,
          checklist: nextList,
          status: allDone ? 'Completed' : t.status === 'Completed' ? 'Upcoming' : t.status,
        };
      })
    );
  };

  const updateTaskMeta = (
    taskId: string,
    deadline: string,
    priority: Priority,
    reason: string
  ) => {
    setLastEditReason(reason || 'Deadline and priority updated by manager.');
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== taskId) return t;
        return {
          ...t,
          dueFull: deadline,
          dueLabel: deadline.includes('·') ? deadline.split('·')[1].trim() : deadline,
          priority,
          activity: [
            {
              id: `ev-${Date.now()}`,
              actor: profile.firstName,
              initials: profile.initials,
              title: `Deadline moved to ${deadline}.`,
              detail: reason || 'Manager updated deadline and priority.',
              timestamp: 'JUST NOW',
            },
            ...t.activity,
          ],
        };
      })
    );
    pushToast({
      title: 'Task updated',
      description: `Deadline moved to ${deadline}.`,
      tone: 'success',
      actionLabel: 'View task',
      onAction: () => navigate('task-detail', { taskId }),
      secondaryLabel: 'Notifications',
      onSecondary: () => navigate('notifications'),
    });
  };

  const resolveBlocker = (taskId: string, note: string) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== taskId) return t;
        return {
          ...t,
          blocked: false,
          status: 'Upcoming',
          nextStepLabel: 'View details',
          activity: [
            {
              id: `ev-${Date.now()}`,
              actor: profile.firstName,
              initials: profile.initials,
              title: 'Blocker cleared by manager.',
              detail: note || 'Final service details have been confirmed.',
              timestamp: 'JUST NOW',
              tag: 'RESOLVED',
            },
            ...t.activity,
          ],
        };
      })
    );
    pushToast({
      title: 'Blocker resolved',
      description: 'The task owner has been notified and work can resume.',
      tone: 'success',
      actionLabel: 'View queue',
      onAction: () => navigate('attention'),
    });
  };

  const addTodo = (input: {
    title: string;
    description: string;
    dueLabel: string;
    priority: Priority;
  }): TodoItem => {
    const id = `todo-${Date.now()}`;
    const isToday = input.dueLabel.toLowerCase().includes('today');
    const newItem: TodoItem = {
      id,
      title: input.title.trim() || 'New personal to-do',
      subtitle: input.description.trim() || 'Draft the key points for this action item.',
      description:
        input.description.trim() ||
        'Keep the message concise, capture the main milestones, and prepare the final version for review.',
      priority: input.priority,
      dueLabel: input.dueLabel.trim() || 'Tomorrow',
      status: 'Open',
      bucket: isToday ? 'Today' : 'Upcoming',
      accent: 'blue',
      activityLabel: 'Just added',
      activityDetail: 'You created this personal to-do in My To-do.',
    };
    setTodos((prev) => [newItem, ...prev]);
    setSelectedTodoId(id);
    pushToast({
      title: 'To-do added',
      description: `${newItem.title} is now in your list.`,
      tone: 'success',
      actionLabel: 'View to-do',
      onAction: () => navigate('todo-detail', { todoId: id }),
    });
    return newItem;
  };

  const toggleTodoDone = (id: string) => {
    setTodos((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const done = item.status !== 'Completed';
        return {
          ...item,
          status: done ? 'Completed' : 'Open',
          bucket: done
            ? 'Completed'
            : item.dueLabel.toLowerCase().includes('today')
              ? 'Today'
              : 'Upcoming',
          activityLabel: done ? 'Completed' : 'Reopened',
          activityDetail: done
            ? 'Marked as complete from My To-do.'
            : 'Moved back to your active list.',
        };
      })
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setProfile(initialProfile);
    setMembers(initialMembers);
    setTasks(initialTasks);
    setTodos(initialTodos);
    setNotifications(initialNotifications);
    setOnboarding(initialOnboarding);
    setDeliverySchedule('digest');
  };

  return (
    <AppContext.Provider
      value={{
        route,
        authView,
        navigate,
        setAuthView,
        isAuthenticated,
        login,
        register,
        logout,
        profile,
        updateProfile,
        updateAvatar,
        deliverySchedule,
        setDeliverySchedule,
        prefsSavedBanner,
        setPrefsSavedBanner,
        onboarding,
        updateOnboarding,
        onboardingStep,
        setOnboardingStep,
        completeOnboarding,
        members,
        inviteMembers,
        selectedMemberId,
        tasks,
        selectedTaskId,
        taskDraft,
        updateTaskDraft,
        publishTaskDraft,
        toggleChecklistItem,
        updateTaskMeta,
        resolveBlocker,
        lastEditReason,
        todos,
        selectedTodoId,
        addTodo,
        toggleTodoDone,
        notifications,
        markAllNotificationsRead,
        unreadCount,
        toasts,
        pushToast,
        dismissToast,
        browseOpen,
        setBrowseOpen,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
