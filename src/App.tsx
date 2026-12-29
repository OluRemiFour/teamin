import React from 'react';
import { AppProvider, useApp } from './store/AppContext';
import { AuthPage } from './pages/AuthPage';
import { OnboardingPage } from './pages/OnboardingPage';
import {
  AttentionQueuePage,
  BlockerDetailPage,
  DashboardOverviewPage,
} from './pages/DashboardPages';
import {
  AssignmentDetailsPage,
  CreateAssignmentPage,
  EditAssignmentPage,
  ReviewAssignmentPage,
  TaskAssignmentsPage,
  UpdatedAssignmentPage,
} from './pages/TaskAssignmentsPages';
import { TodoDetailPage, TodoListPage } from './pages/TodoPages';
import {
  InsightsPage,
  TeamPage,
  WorkloadPage,
} from './pages/TeamAndManagementPages';
import {
  NotificationPreferencesPage,
  NotificationsPage,
  SettingsPage,
} from './pages/AccountPages';
import { ToastStack } from './components/ui';

const RouterView: React.FC = () => {
  const { route, toasts, dismissToast } = useApp();

  if (route === 'auth') {
    return (
      <>
        <AuthPage />
        <ToastStack toasts={toasts} onDismiss={dismissToast} />
      </>
    );
  }
  if (route === 'onboarding') {
    return (
      <>
        <OnboardingPage />
        <ToastStack toasts={toasts} onDismiss={dismissToast} />
      </>
    );
  }

  switch (route) {
    case 'overview':
      return <DashboardOverviewPage />;
    case 'attention':
      return <AttentionQueuePage />;
    case 'blocker-detail':
      return <BlockerDetailPage />;
    case 'tasks':
      return <TaskAssignmentsPage />;
    case 'task-create':
      return <CreateAssignmentPage />;
    case 'task-review':
      return <ReviewAssignmentPage />;
    case 'task-detail':
      return <AssignmentDetailsPage />;
    case 'task-edit':
      return <EditAssignmentPage />;
    case 'task-updated':
      return <UpdatedAssignmentPage />;
    case 'todo':
      return <TodoListPage />;
    case 'todo-detail':
      return <TodoDetailPage />;
    case 'team':
      return <TeamPage />;
    case 'workload':
      return <WorkloadPage />;
    case 'insights':
      return <InsightsPage />;
    case 'notifications':
      return <NotificationsPage />;
    case 'settings':
      return <SettingsPage />;
    case 'settings-preferences':
      return <NotificationPreferencesPage />;
    default:
      return <DashboardOverviewPage />;
  }
};

export function App() {
  return (
    <AppProvider>
      <RouterView />
    </AppProvider>
  );
}

export default App;
