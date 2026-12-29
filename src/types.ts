export type AuthView =
  | 'signin'
  | 'signup'
  | 'reset'
  | 'inbox'
  | 'new-password'
  | 'password-updated';

export type AppRoute =
  | 'auth'
  | 'onboarding'
  | 'overview'
  | 'attention'
  | 'blocker-detail'
  | 'tasks'
  | 'task-create'
  | 'task-review'
  | 'task-detail'
  | 'task-edit'
  | 'task-updated'
  | 'todo'
  | 'todo-detail'
  | 'team'
  | 'workload'
  | 'insights'
  | 'notifications'
  | 'settings'
  | 'settings-preferences';

export type TaskStatus = 'Overdue' | 'At risk' | 'Upcoming' | 'Completed';
export type Priority = 'High' | 'Medium' | 'Low';
export type TodoStatus = 'In progress' | 'Open' | 'Completed';
export type TodoBucket = 'Today' | 'Upcoming' | 'Completed';
export type DeliverySchedule = 'approach' | 'digest';

export interface ChecklistItem {
  id: string;
  title: string;
  description: string;
  done: boolean;
}

export interface ActivityEvent {
  id: string;
  actor: string;
  initials: string;
  title: string;
  detail: string;
  timestamp: string;
  tag?: string;
}

export interface TaskAssignment {
  id: string;
  title: string;
  subtitle: string;
  ownerId: string;
  dueLabel: string;
  dueFull: string;
  status: TaskStatus;
  blocked?: boolean;
  blockerTitle?: string;
  blockerDetail?: string;
  blockerNote?: string;
  recommendedStep?: string;
  recommendedDetail?: string;
  priority: Priority;
  expectedOutcome: string;
  outcomeDetail: string;
  checklist: ChecklistItem[];
  attachmentName?: string;
  accent: 'rose' | 'blue' | 'green' | 'purple' | 'amber';
  nextStepLabel?: string;
  activity: ActivityEvent[];
}

export interface TodoItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  priority: Priority;
  dueLabel: string;
  status: TodoStatus;
  bucket: TodoBucket;
  accent: 'rose' | 'blue' | 'green' | 'purple';
  activityLabel: string;
  activityDetail: string;
}

export interface TeamMember {
  id: string;
  name: string;
  fullName: string;
  initials: string;
  email: string;
  role: string;
  department: string;
  assigned: number;
  completed: number;
  currentTask: string;
  avatarBg: string;
  avatarInk: string;
  status: 'Active' | 'Pending';
}

export interface NotificationItem {
  id: string;
  group: string;
  time: string;
  initials: string;
  avatarBg: string;
  avatarInk: string;
  title: string;
  description: string;
  actionLabel: string;
  targetRoute: AppRoute;
  targetId?: string;
  read?: boolean;
}

export interface UserProfile {
  fullName: string;
  firstName: string;
  email: string;
  initials: string;
  role: string;
  workspace: string;
  departmentDescription: string;
  access: string;
  avatarUrl: string | null;
}

export interface ToastMessage {
  id: string;
  title: string;
  description: string;
  tone: 'success' | 'info' | 'warning';
  actionLabel?: string;
  onAction?: () => void;
  secondaryLabel?: string;
  onSecondary?: () => void;
}

export interface TaskDraft {
  title: string;
  assigneeId: string;
  deadline: string;
  priority: Priority;
  expectedOutcome: string;
  checklistText: string;
  attachmentName?: string;
}

export interface OnboardingState {
  departmentName: string;
  description: string;
  invites: string;
  firstTaskTitle: string;
  firstTaskAssignee: string;
  firstTaskDeadline: string;
  firstTaskPriority: Priority;
}
