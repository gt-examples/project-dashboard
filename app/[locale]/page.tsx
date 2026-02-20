import { T } from "gt-next";
import { getGT } from "gt-next/server";
import { Num, DateTime, Var } from "gt-next";
import { LocaleSelector } from "gt-next";

interface Project {
  id: string;
  name: string;
  tasksTotal: number;
  tasksCompleted: number;
  teamSize: number;
  deadline: Date;
  status: "on-track" | "at-risk" | "behind";
}

const projects: Project[] = [
  {
    id: "1",
    name: "Website Redesign",
    tasksTotal: 48,
    tasksCompleted: 36,
    teamSize: 6,
    deadline: new Date("2026-03-15"),
    status: "on-track",
  },
  {
    id: "2",
    name: "Mobile App v2",
    tasksTotal: 72,
    tasksCompleted: 28,
    teamSize: 8,
    deadline: new Date("2026-04-01"),
    status: "at-risk",
  },
  {
    id: "3",
    name: "API Migration",
    tasksTotal: 35,
    tasksCompleted: 10,
    teamSize: 4,
    deadline: new Date("2026-03-28"),
    status: "behind",
  },
  {
    id: "4",
    name: "Analytics Platform",
    tasksTotal: 56,
    tasksCompleted: 56,
    teamSize: 5,
    deadline: new Date("2026-02-28"),
    status: "on-track",
  },
  {
    id: "5",
    name: "Design System",
    tasksTotal: 40,
    tasksCompleted: 32,
    teamSize: 3,
    deadline: new Date("2026-05-10"),
    status: "on-track",
  },
  {
    id: "6",
    name: "Cloud Migration",
    tasksTotal: 64,
    tasksCompleted: 22,
    teamSize: 7,
    deadline: new Date("2026-06-01"),
    status: "at-risk",
  },
];

function getStatusColor(status: Project["status"]) {
  switch (status) {
    case "on-track":
      return "bg-emerald-500/15 text-emerald-400 border-emerald-500/20";
    case "at-risk":
      return "bg-amber-500/15 text-amber-400 border-amber-500/20";
    case "behind":
      return "bg-red-500/15 text-red-400 border-red-500/20";
  }
}

function getProgressColor(status: Project["status"]) {
  switch (status) {
    case "on-track":
      return "bg-emerald-500";
    case "at-risk":
      return "bg-amber-500";
    case "behind":
      return "bg-red-500";
  }
}

export default async function Home() {
  const gt = await getGT();

  const totalTasks = projects.reduce((sum, p) => sum + p.tasksTotal, 0);
  const completedTasks = projects.reduce((sum, p) => sum + p.tasksCompleted, 0);
  const totalMembers = projects.reduce((sum, p) => sum + p.teamSize, 0);
  const overallCompletion = Math.round((completedTasks / totalTasks) * 100);

  return (
    <div className="min-h-screen bg-neutral-950 font-sans text-neutral-200">
      {/* Header */}
      <header className="border-b border-neutral-800 bg-neutral-950">
        <div className="max-w-5xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <a
              href="https://generaltranslation.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-neutral-400 hover:text-neutral-200 transition-colors"
            >
              General Translation
            </a>
            <span className="text-neutral-700">/</span>
            <h1 className="text-sm font-semibold text-neutral-100">
              {gt("Project Dashboard")}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/gt-examples/project-dashboard"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-400 hover:text-neutral-200 transition-colors"
              aria-label="View on GitHub"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </a>
            <LocaleSelector />
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12">
        {/* Disclaimer */}
        <div className="mb-8 rounded-lg border border-neutral-800 bg-neutral-900/50 px-4 py-3">
          <p className="text-xs text-neutral-500">
            <T>
              This is an example application built with General Translation to
              demonstrate internationalization in a project management dashboard.
            </T>
          </p>
        </div>

        {/* Page title */}
        <div className="mb-10">
          <h2 className="text-2xl font-semibold text-neutral-100 mb-2">
            {gt("Project Overview")}
          </h2>
          <p className="text-base text-neutral-400 leading-relaxed">
            <T>
              Track progress across all active projects with deadlines, task
              completion, and team allocation.
            </T>
          </p>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          <T>
            <div className="rounded-lg border border-neutral-800 bg-neutral-900/50 p-5">
              <p className="text-xs font-medium text-neutral-500 uppercase tracking-wider mb-2">
                Total Projects
              </p>
              <p className="text-2xl font-semibold text-neutral-100">
                <Num>{projects.length}</Num>
              </p>
            </div>
            <div className="rounded-lg border border-neutral-800 bg-neutral-900/50 p-5">
              <p className="text-xs font-medium text-neutral-500 uppercase tracking-wider mb-2">
                Tasks Completed
              </p>
              <p className="text-2xl font-semibold text-neutral-100">
                <Num>{completedTasks}</Num> / <Num>{totalTasks}</Num>
              </p>
            </div>
            <div className="rounded-lg border border-neutral-800 bg-neutral-900/50 p-5">
              <p className="text-xs font-medium text-neutral-500 uppercase tracking-wider mb-2">
                Overall Completion
              </p>
              <p className="text-2xl font-semibold text-neutral-100">
                <Num>{overallCompletion}</Num>%
              </p>
            </div>
            <div className="rounded-lg border border-neutral-800 bg-neutral-900/50 p-5">
              <p className="text-xs font-medium text-neutral-500 uppercase tracking-wider mb-2">
                Team Members
              </p>
              <p className="text-2xl font-semibold text-neutral-100">
                <Num>{totalMembers}</Num>
              </p>
            </div>
          </T>
        </div>

        {/* Project list */}
        <div className="space-y-4">
          {projects.map((project) => {
            const completion = Math.round(
              (project.tasksCompleted / project.tasksTotal) * 100
            );
            const statusLabel =
              project.status === "on-track"
                ? gt("On Track")
                : project.status === "at-risk"
                  ? gt("At Risk")
                  : gt("Behind");

            return (
              <div
                key={project.id}
                className="rounded-lg border border-neutral-800 bg-neutral-900/50 p-5"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <h3 className="text-base font-semibold text-neutral-100">
                      <Var>{project.name}</Var>
                    </h3>
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${getStatusColor(project.status)}`}
                    >
                      {statusLabel}
                    </span>
                  </div>
                  <div className="text-sm text-neutral-400">
                    <T>
                      Deadline:{" "}
                      <DateTime options={{ dateStyle: "medium" }}>{project.deadline}</DateTime>
                    </T>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="mb-3">
                  <div className="h-1.5 rounded-full bg-neutral-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${getProgressColor(project.status)}`}
                      style={{ width: `${completion}%` }}
                    />
                  </div>
                </div>

                <T>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 text-sm text-neutral-400">
                    <span>
                      <Num>{project.tasksCompleted}</Num> /{" "}
                      <Num>{project.tasksTotal}</Num> tasks
                    </span>
                    <span>
                      <Num>{completion}</Num>% complete
                    </span>
                    <span>
                      <Num>{project.teamSize}</Num> team members
                    </span>
                  </div>
                </T>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
