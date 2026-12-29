import React from 'react';
import { Check } from 'lucide-react';
import { useApp } from '../store/AppContext';
import { Button, FloatingInput, FloatingSelect, TeaminLogo } from '../components/ui';
import { Priority } from '../types';

const steps = [
  { id: 1, label: 'Department' },
  { id: 2, label: 'Teammates' },
  { id: 3, label: 'First task' },
  { id: 4, label: 'Review' },
];

export const OnboardingPage: React.FC = () => {
  const {
    onboarding,
    updateOnboarding,
    onboardingStep,
    setOnboardingStep,
    completeOnboarding,
    members,
  } = useApp();

  const progressMap: Record<number, number> = { 1: 0, 2: 25, 3: 50, 4: 75, 5: 100 };
  const pct = progressMap[onboardingStep] ?? 0;

  return (
    <div className="min-h-screen bg-[#FBF9FC] flex flex-col">
      {/* Top White Bar matching Manager onboarding.svg */}
      <header className="h-[68px] bg-white border-b border-[#EEEAF1] px-6 sm:px-10 flex items-center justify-between">
        <TeaminLogo height={30} />
        <span className="text-[13px] font-semibold text-[#292334]">
          Workspace setup
        </span>
      </header>

      <main className="flex-1 flex flex-col items-center px-4 sm:px-8 pt-12 sm:pt-16 pb-16">
        <div className="text-center mb-10 sm:mb-12">
          <h1 className="text-[28px] sm:text-[32px] font-bold text-[#141B29] tracking-[-0.025em]">
            {onboardingStep === 5 ? 'Welcome to your workspace' : 'Welcome to Teamin'}
          </h1>
          <p className="text-[14px] text-[#605769] mt-1.5">
            {onboardingStep === 5
              ? 'Your team is ready to get started.'
              : 'Complete four steps to set up your workspace.'}
          </p>
        </div>

        <div className="w-full max-w-[920px] grid grid-cols-1 md:grid-cols-[248px_1fr] gap-6 items-start">
          {/* Left Step Rail */}
          <aside className="teamin-card p-6">
            <h2 className="text-[17px] font-bold text-[#141B29] mb-4">
              Set up workspace
            </h2>
            <nav className="grid grid-cols-2 md:flex md:flex-col gap-1.5 md:gap-1">
              {steps.map((s) => {
                const isDone = onboardingStep > s.id || onboardingStep === 5;
                const isActive = onboardingStep === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      if (onboardingStep !== 5) setOnboardingStep(s.id);
                    }}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-semibold transition text-left shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#F5E8F7] text-[#752092]'
                        : isDone
                          ? 'text-[#292334] hover:bg-[#F8F9FB]'
                          : 'text-[#605769] hover:bg-[#F8F9FB]'
                    }`}
                  >
                    {isDone ? (
                      <Check className="w-3.5 h-3.5 text-[#292334]" strokeWidth={2.4} />
                    ) : (
                      <span className="w-3.5 text-center text-[12px] font-bold">
                        {s.id}
                      </span>
                    )}
                    <span>{s.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Right Form Card */}
          <section className="teamin-card p-6 sm:p-8 animate-fade-in" key={onboardingStep}>
            {/* Progress Bar */}
            <div className="flex items-center gap-3 mb-5">
              <div className="flex-1 h-1.5 rounded-full bg-[#F0DFF6] overflow-hidden">
                <div
                  className="h-full bg-[#752092] rounded-full transition-all duration-300"
                  style={{ width: `${Math.max(pct, 0)}%` }}
                />
              </div>
              <span className="text-[11px] font-semibold text-[#605769] tabular-nums">
                {pct}%
              </span>
            </div>

            {onboardingStep === 1 && (
              <div>
                <p className="text-[12px] font-semibold text-[#752092]">Step 1 of 4</p>
                <h2 className="text-[24px] sm:text-[26px] font-bold text-[#141B29] tracking-[-0.02em] mt-1">
                  Set up your department
                </h2>
                <p className="text-[13px] text-[#605769] mt-1 mb-6">
                  Give your team a shared place for assignments.
                </p>

                <div className="space-y-5 max-w-[440px]">
                  <FloatingInput
                    label="Department name"
                    value={onboarding.departmentName}
                    onChange={(v) => updateOnboarding({ departmentName: v })}
                    placeholder="Media Department"
                  />
                  <FloatingInput
                    label="Description (optional)"
                    value={onboarding.description}
                    onChange={(v) => updateOnboarding({ description: v })}
                    placeholder="Sunday service design and communications"
                  />
                  <div className="pt-1">
                    <Button size="lg" onClick={() => setOnboardingStep(2)}>
                      Continue
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {onboardingStep === 2 && (
              <div>
                <p className="text-[12px] font-semibold text-[#752092]">Step 2 of 4</p>
                <h2 className="text-[24px] sm:text-[26px] font-bold text-[#141B29] tracking-[-0.02em] mt-1">
                  Invite your teammates
                </h2>
                <p className="text-[13px] text-[#605769] mt-1 mb-6">
                  Add the people who will receive assignments in this department.
                </p>

                <div className="space-y-3 max-w-[440px]">
                  <FloatingInput
                    label="Email addresses"
                    value={onboarding.invites}
                    onChange={(v) => updateOnboarding({ invites: v })}
                    placeholder="adenike@example.com"
                  />
                  <p className="text-[12px] text-[#605769]">
                    Separate multiple addresses with commas.
                  </p>
                </div>

                <div className="flex items-center justify-end gap-3 mt-8">
                  <Button variant="soft" size="md" onClick={() => setOnboardingStep(1)}>
                    Back
                  </Button>
                  <Button size="md" onClick={() => setOnboardingStep(3)}>
                    Continue
                  </Button>
                </div>
              </div>
            )}

            {onboardingStep === 3 && (
              <div>
                <p className="text-[12px] font-semibold text-[#752092]">Step 3 of 4</p>
                <h2 className="text-[24px] sm:text-[26px] font-bold text-[#141B29] tracking-[-0.02em] mt-1">
                  Assign your first task
                </h2>
                <p className="text-[13px] text-[#605769] mt-1 mb-6">
                  Choose one owner and set a clear deadline.
                </p>

                <div className="space-y-5 max-w-[460px]">
                  <FloatingInput
                    label="Task title"
                    value={onboarding.firstTaskTitle}
                    onChange={(v) => updateOnboarding({ firstTaskTitle: v })}
                  />
                  <FloatingSelect
                    label="Assignee"
                    value={onboarding.firstTaskAssignee}
                    onChange={(v) => updateOnboarding({ firstTaskAssignee: v })}
                    options={members.map((m) => ({ label: m.name, value: m.name }))}
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FloatingInput
                      label="Deadline"
                      value={onboarding.firstTaskDeadline}
                      onChange={(v) => updateOnboarding({ firstTaskDeadline: v })}
                    />
                    <FloatingSelect
                      label="Priority"
                      value={onboarding.firstTaskPriority}
                      onChange={(v) =>
                        updateOnboarding({ firstTaskPriority: v as Priority })
                      }
                      options={[
                        { label: 'High', value: 'High' },
                        { label: 'Medium', value: 'Medium' },
                        { label: 'Low', value: 'Low' },
                      ]}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end gap-3 mt-8">
                  <Button variant="soft" size="md" onClick={() => setOnboardingStep(2)}>
                    Back
                  </Button>
                  <Button size="md" onClick={() => setOnboardingStep(4)}>
                    Review setup
                  </Button>
                </div>
              </div>
            )}

            {onboardingStep === 4 && (
              <div>
                <p className="text-[12px] font-semibold text-[#752092]">Step 4 of 4</p>
                <h2 className="text-[24px] sm:text-[26px] font-bold text-[#141B29] tracking-[-0.02em] mt-1">
                  Review your workspace
                </h2>
                <p className="text-[13px] text-[#605769] mt-1 mb-6">
                  Check the details before sending the invitation and assigning the task.
                </p>

                <div className="space-y-5 max-w-[460px]">
                  <FloatingInput
                    label="Department"
                    value={onboarding.departmentName}
                    readOnly
                  />
                  <FloatingInput
                    label="Invitation"
                    value={onboarding.invites}
                    readOnly
                  />
                  <FloatingInput
                    label="First assignment"
                    value={onboarding.firstTaskTitle}
                    readOnly
                  />
                  <p className="text-[13px] text-[#605769] pt-1">
                    {onboarding.firstTaskAssignee} · {onboarding.firstTaskPriority} priority ·{' '}
                    {onboarding.firstTaskDeadline}
                  </p>
                </div>

                <div className="flex items-center justify-end gap-3 mt-8">
                  <Button variant="soft" size="md" onClick={() => setOnboardingStep(3)}>
                    Back
                  </Button>
                  <Button size="md" onClick={() => setOnboardingStep(5)}>
                    Finish setup
                  </Button>
                </div>
              </div>
            )}

            {onboardingStep === 5 && (
              <div>
                <p className="text-[12px] font-semibold text-[#752092]">Setup complete</p>
                <h2 className="text-[24px] sm:text-[26px] font-bold text-[#141B29] tracking-[-0.02em] mt-1">
                  Your department is ready
                </h2>
                <p className="text-[13px] text-[#605769] mt-1 mb-6">
                  {onboarding.departmentName} is set up.
                </p>

                <div className="space-y-5">
                  <div>
                    <h3 className="text-[14px] font-bold text-[#141B29]">
                      Invitation sent
                    </h3>
                    <p className="text-[13px] text-[#605769] mt-1">
                      {onboarding.invites}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-[14px] font-bold text-[#141B29]">
                      First assignment
                    </h3>
                    <span className="inline-flex items-center gap-1.5 mt-2 px-2.5 py-1 rounded-full bg-[#F1F3F6] text-[#4C4654] text-[11px] font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#665F70]" />
                      Upcoming
                    </span>
                    <p className="text-[15px] font-bold text-[#141B29] mt-2.5">
                      {onboarding.firstTaskTitle}
                    </p>
                    <p className="text-[13px] text-[#605769] mt-0.5">
                      {onboarding.firstTaskAssignee} · {onboarding.firstTaskDeadline}
                    </p>
                  </div>

                  <div className="pt-2">
                    <Button size="lg" onClick={completeOnboarding}>
                      Open department dashboard
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
};
