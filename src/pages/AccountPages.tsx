import React, { useMemo, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { useApp } from '../store/AppContext';
import { AppShell } from '../components/AppShell';
import { Avatar, Button, FloatingInput, Modal } from '../components/ui';
import { DeliverySchedule } from '../types';

/* ---------------- 1. ALL NOTIFICATIONS ---------------- */
export const NotificationsPage: React.FC = () => {
  const { notifications, navigate, markAllNotificationsRead } = useApp();

  const grouped = useMemo(() => {
    const map = new Map<string, typeof notifications>();
    notifications.forEach((n) => {
      const list = map.get(n.group) ?? [];
      list.push(n);
      map.set(n.group, list);
    });
    return Array.from(map.entries());
  }, [notifications]);

  return (
    <AppShell title="All notifications">
      <div className="space-y-5 animate-fade-in">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-[22px] font-bold text-[#141B29] tracking-[-0.02em]">
              All Notifications
            </h2>
            <p className="text-[13px] text-[#605769] mt-0.5">
              Task updates, blockers and deadline changes in your department.
            </p>
          </div>
          {notifications.some((n) => !n.read) && (
            <Button variant="soft" size="sm" onClick={markAllNotificationsRead}>
              Mark all read
            </Button>
          )}
        </div>

        <div className="space-y-4">
          {grouped.map(([dateLabel, items]) => (
            <section key={dateLabel} className="teamin-card p-5 sm:p-6 space-y-3">
              <h3 className="text-[16px] font-bold text-[#141B29]">{dateLabel}</h3>
              <div className="space-y-2.5">
                {items.map((n) => (
                  <div
                    key={n.id}
                    className={`rounded-xl px-4 py-3.5 flex flex-wrap sm:flex-nowrap items-center gap-3.5 border transition ${
                      n.read
                        ? 'bg-[#FBF9FC] border-[#F0ECF3]'
                        : 'bg-[#FAF5FC] border-[#EBD5F2]'
                    }`}
                  >
                    <span className="text-[11px] font-semibold text-[#605769] w-[70px] shrink-0 tabular-nums">
                      {n.time}
                    </span>
                    <Avatar
                      initials={n.initials}
                      bg={n.avatarBg}
                      ink={n.avatarInk}
                      size="md"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-[14px] font-bold text-[#141B29] leading-tight">
                        {n.title}
                      </p>
                      <p className="text-[12px] text-[#605769] mt-0.5">
                        {n.description}
                      </p>
                    </div>
                    <Button
                      variant="soft"
                      size="sm"
                      onClick={() =>
                        navigate(n.targetRoute, { taskId: n.targetId })
                      }
                    >
                      {n.actionLabel}
                    </Button>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </AppShell>
  );
};

/* ---------------- SHARED PROFILE CARD ---------------- */
const ManagerProfileCard: React.FC<{
  showActions?: boolean;
  onEditProfile?: () => void;
  onAddPicture?: () => void;
}> = ({ showActions = false, onEditProfile, onAddPicture }) => {
  const { profile } = useApp();
  return (
    <aside className="teamin-card p-6 sm:p-7 space-y-5">
      <Avatar
        initials={profile.initials}
        imageUrl={profile.avatarUrl}
        bg="#752092"
        ink="#FFFFFF"
        size="xl"
      />
      <div className="pb-5 border-b border-[#EEEAF1]">
        <h2 className="text-[22px] font-bold text-[#141B29] tracking-[-0.02em]">
          {profile.fullName}
        </h2>
        <p className="text-[13px] text-[#605769] mt-0.5">{profile.role}</p>
      </div>
      <div className="space-y-4">
        <div>
          <p className="text-[11px] font-semibold text-[#777280]">Workspace</p>
          <p className="text-[14px] font-bold text-[#141B29] mt-0.5">
            {profile.workspace}
          </p>
        </div>
        <div>
          <p className="text-[11px] font-semibold text-[#777280]">Access</p>
          <p className="text-[14px] font-bold text-[#141B29] mt-0.5">
            {profile.access}
          </p>
        </div>
      </div>

      {showActions && (
        <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
          <Button variant="soft" size="sm" onClick={onAddPicture}>
            {profile.avatarUrl ? 'Change picture' : 'Add profile picture'}
          </Button>
          <Button size="sm" onClick={onEditProfile}>
            Edit profile
          </Button>
        </div>
      )}
    </aside>
  );
};

/* ---------------- 2. MANAGER SETTINGS ---------------- */
type ProfileModalStep =
  | null
  | 'edit'
  | 'edit-done'
  | 'pic-choose'
  | 'pic-preview'
  | 'pic-done';

export const SettingsPage: React.FC = () => {
  const {
    profile,
    updateProfile,
    updateAvatar,
    deliverySchedule,
    prefsSavedBanner,
    navigate,
  } = useApp();

  const [modalStep, setModalStep] = useState<ProfileModalStep>(null);
  const [nameInput, setNameInput] = useState(profile.fullName);
  const [roleInput, setRoleInput] = useState(profile.role);
  const [previewUrl, setPreviewUrl] = useState<string>('/assets/sample-avatar.svg');
  const fileRef = useRef<HTMLInputElement>(null);

  const openEdit = () => {
    setNameInput(profile.fullName);
    setRoleInput(profile.role);
    setModalStep('edit');
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(nameInput, roleInput);
    setModalStep('edit-done');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPreviewUrl(reader.result);
        setModalStep('pic-preview');
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <AppShell title="Manager settings">
      <div className="space-y-5 animate-fade-in">
        <div>
          <p className="text-[13px] text-[#605769]">
            Manage your account and how you hear about your department.
          </p>
          {prefsSavedBanner && (
            <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5E8F7] text-[#752092] text-[12px] font-semibold">
              <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
              Notification preferences saved
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[310px_1fr] gap-5 items-start">
          <ManagerProfileCard
            showActions
            onEditProfile={openEdit}
            onAddPicture={() => setModalStep('pic-choose')}
          />

          <section className="teamin-card p-6 sm:p-8 space-y-5">
            <div className="pb-5 border-b border-[#EEEAF1]">
              <h2 className="text-[22px] font-bold text-[#141B29]">
                Notification preferences
              </h2>
              <p className="text-[13px] text-[#605769] mt-1">
                Delivery settings for your manager workspace.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#EEEAF1]">
              <div>
                <p className="text-[14px] font-bold text-[#141B29]">Blocker alerts</p>
                <p className="text-[13px] text-[#605769] mt-0.5">
                  When someone requests help with a task.
                </p>
              </div>
              <span className="px-3 py-1.5 rounded-lg bg-[#F5E8F7] text-[#752092] text-[11px] font-semibold">
                Immediate
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#EEEAF1]">
              <div>
                <p className="text-[14px] font-bold text-[#141B29]">Deadline updates</p>
                <p className="text-[13px] text-[#605769] mt-0.5">
                  Upcoming deadlines and overdue work.
                </p>
              </div>
              <span className="px-3 py-1.5 rounded-lg bg-[#F8F9FB] border border-[#EEEAF1] text-[#292334] text-[11px] font-semibold">
                {deliverySchedule === 'approach'
                  ? 'As deadlines approach'
                  : 'Daily digest'}
              </span>
            </div>

            <div className="pt-1">
              <Button onClick={() => navigate('settings-preferences')}>
                Edit preferences
              </Button>
            </div>
          </section>
        </div>
      </div>

      {/* Modal 1: Edit profile */}
      <Modal
        open={modalStep === 'edit'}
        onClose={() => setModalStep(null)}
        title="Edit profile"
        maxWidth="max-w-[500px]"
      >
        <form onSubmit={handleSaveProfile} className="space-y-5">
          <FloatingInput
            label="Display name"
            value={nameInput}
            onChange={setNameInput}
            required
          />
          <FloatingInput
            label="Job title"
            value={roleInput}
            onChange={setRoleInput}
            required
          />
          <div className="flex items-center justify-end gap-3 pt-2">
            <Button variant="soft" onClick={() => setModalStep(null)}>
              Cancel
            </Button>
            <Button type="submit">Save profile</Button>
          </div>
        </form>
      </Modal>

      {/* Modal 2: Profile updated */}
      <Modal
        open={modalStep === 'edit-done'}
        onClose={() => setModalStep(null)}
        title="Profile updated"
        maxWidth="max-w-[460px]"
      >
        <div className="space-y-1 mb-5">
          <p className="text-[15px] font-bold text-[#141B29]">{profile.fullName}</p>
          <p className="text-[13px] text-[#605769]">
            {profile.role} · {profile.workspace}
          </p>
        </div>
        <Button variant="soft" onClick={() => setModalStep(null)}>
          Back to settings
        </Button>
      </Modal>

      {/* Modal 3: Add profile picture */}
      <Modal
        open={modalStep === 'pic-choose'}
        onClose={() => setModalStep(null)}
        title="Add profile picture"
        maxWidth="max-w-[500px]"
      >
        <div className="space-y-2 mb-6">
          <p className="text-[14px] font-bold text-[#141B29]">
            Choose a JPG or PNG image
          </p>
          <p className="text-[13px] text-[#605769]">
            Preview a sample image or upload your own photo to try this flow.
          </p>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
          />
        </div>
        <div className="flex flex-wrap items-center justify-end gap-2.5">
          <Button variant="outline" onClick={() => fileRef.current?.click()}>
            Upload file
          </Button>
          <Button variant="soft" onClick={() => setModalStep(null)}>
            Cancel
          </Button>
          <Button
            onClick={() => {
              setPreviewUrl('/assets/sample-avatar.svg');
              setModalStep('pic-preview');
            }}
          >
            Choose sample image
          </Button>
        </div>
      </Modal>

      {/* Modal 4: Preview profile picture */}
      <Modal
        open={modalStep === 'pic-preview'}
        onClose={() => setModalStep(null)}
        title="Preview profile picture"
        maxWidth="max-w-[500px]"
      >
        <div className="space-y-3 mb-6">
          <img
            src={previewUrl}
            alt="Preview avatar"
            className="w-20 h-20 rounded-full object-cover"
          />
          <p className="text-[13px] text-[#605769]">Preview your workspace avatar</p>
        </div>
        <div className="flex items-center justify-end gap-2.5">
          <Button variant="soft" onClick={() => setModalStep('pic-choose')}>
            Choose another
          </Button>
          <Button
            onClick={() => {
              updateAvatar(previewUrl);
              setModalStep('pic-done');
            }}
          >
            Use this picture
          </Button>
        </div>
      </Modal>

      {/* Modal 5: Profile picture updated */}
      <Modal
        open={modalStep === 'pic-done'}
        onClose={() => setModalStep(null)}
        title="Profile picture updated"
        maxWidth="max-w-[460px]"
      >
        <div className="space-y-4">
          <img
            src={profile.avatarUrl || '/assets/sample-avatar.svg'}
            alt="Updated avatar"
            className="w-20 h-20 rounded-full object-cover"
          />
          <p className="text-[13px] text-[#605769]">
            Your profile picture has been updated.
          </p>
          <div className="flex flex-col items-start gap-2.5 pt-1">
            <Button variant="soft" onClick={() => setModalStep('pic-choose')}>
              Change picture
            </Button>
            <Button variant="soft" onClick={() => setModalStep(null)}>
              Back to settings
            </Button>
          </div>
        </div>
      </Modal>
    </AppShell>
  );
};

/* ---------------- 3. NOTIFICATION PREFERENCES ---------------- */
export const NotificationPreferencesPage: React.FC = () => {
  const {
    deliverySchedule,
    setDeliverySchedule,
    setPrefsSavedBanner,
    navigate,
  } = useApp();
  const [choice, setChoice] = useState<DeliverySchedule>(deliverySchedule);

  const handleSave = () => {
    setDeliverySchedule(choice);
    setPrefsSavedBanner(true);
    navigate('settings');
  };

  return (
    <AppShell title="Notification preferences" showBottomUser>
      <div className="space-y-5 animate-fade-in">
        <p className="text-[13px] text-[#605769]">
          Choose when Teamin should bring department updates to your attention.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-[310px_1fr] gap-5 items-start">
          <ManagerProfileCard />

          <section className="teamin-card p-6 sm:p-8 space-y-5">
            <div className="pb-5 border-b border-[#EEEAF1]">
              <h2 className="text-[22px] font-bold text-[#141B29]">
                Delivery schedule
              </h2>
              <p className="text-[13px] font-bold text-[#141B29] mt-3">
                Deadline updates
              </p>
              <p className="text-[13px] text-[#605769] mt-0.5">
                Choose how often to hear about upcoming and overdue tasks.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#EEEAF1]">
              <div>
                <p className="text-[14px] font-bold text-[#141B29]">
                  As deadlines approach
                </p>
                <p className="text-[13px] text-[#605769] mt-0.5">
                  Receive each time-sensitive update individually.
                </p>
              </div>
              <Button
                variant={choice === 'approach' ? 'soft' : 'outline'}
                size="sm"
                onClick={() => setChoice('approach')}
                className={choice === 'approach' ? 'ring-1 ring-[#752092]/25' : ''}
              >
                {choice === 'approach' ? 'Selected' : 'Select'}
              </Button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#EEEAF1]">
              <div>
                <p className="text-[14px] font-bold text-[#141B29]">Daily digest</p>
                <p className="text-[13px] text-[#605769] mt-0.5">
                  Group deadline updates into one daily summary.
                </p>
              </div>
              <Button
                variant={choice === 'digest' ? 'soft' : 'outline'}
                size="sm"
                onClick={() => setChoice('digest')}
                className={choice === 'digest' ? 'ring-1 ring-[#752092]/25' : ''}
              >
                {choice === 'digest' ? 'Selected' : 'Select'}
              </Button>
            </div>

            <div>
              <p className="text-[14px] font-bold text-[#141B29]">Blocker alerts</p>
              <p className="text-[13px] text-[#605769] mt-0.5">
                Immediate for both schedules so you can respond to a request for help.
              </p>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4">
              <Button variant="soft" onClick={() => navigate('settings')}>
                Cancel
              </Button>
              <Button onClick={handleSave}>Save preferences</Button>
            </div>
          </section>
        </div>
      </div>
    </AppShell>
  );
};
