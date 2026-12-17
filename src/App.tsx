import { Button, Card, Tabs } from "@xingxingmofashu/ui";

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/xingxingmofashu",
    icon: <GitHubIcon />,
  },
  {
    label: "X",
    href: "https://x.com/xingxingmofashu",
    icon: <XIcon />,
  },
];

const facts = ["上海 · UTC+8", "独立开发 & 公开构建", "Web · 原生 · 开发者工具"];

const nowItems = [
  "维护 @xingxingmofashu/ui 和 pindou",
  "打磨 Wallhaven、VideoWallpaper 等原生应用",
  "探索 AI agent 与开发者工具",
];

const skillGroups = [
  {
    title: "Web",
    items: ["TypeScript", "React 19", "Next.js", "Tailwind CSS 4", "Vue 3 / Nuxt"],
  },
  {
    title: "原生",
    items: ["Swift", "SwiftUI", "AppKit", "iOS", "macOS", "Electron"],
  },
  {
    title: "工程",
    items: ["Node.js", "pnpm", "Vite", "Vitest", "Playwright", "PostgreSQL"],
  },
  {
    title: "探索",
    items: ["AI agents", "PWA", "Homebrew", "Rust"],
  },
];

const projects = [
  {
    name: "@xingxingmofashu/ui",
    tag: "组件库",
    description: "Liquid Glass React 组件库与文档",
    href: "https://ui.xingxingmofashu.com/",
  },
  {
    name: "pindou",
    tag: "产品",
    description: "拼豆图纸编辑器与分享社区",
    href: "https://xingxing-pindou.vercel.app",
  },
  {
    name: "Wallhaven",
    tag: "iOS",
    description: "原生 iOS Wallhaven 壁纸浏览器",
    href: "https://github.com/xingxingmofashu/Wallhaven",
  },
  {
    name: "VideoWallpaper",
    tag: "macOS",
    description: "macOS 视频壁纸命令行工具",
    href: "https://github.com/xingxingmofashu/VideoWallpaper",
  },
];

function GitHubIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .5C5.73.5.75 5.48.75 11.75c0 4.97 3.22 9.18 7.69 10.67.56.1.77-.24.77-.54 0-.27-.01-1.16-.02-2.1-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.72.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.57 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.16.9-.25 1.86-.38 2.82-.38.96 0 1.92.13 2.82.38 2.15-1.46 3.1-1.16 3.1-1.16.61 1.55.23 2.7.11 2.98.72.79 1.16 1.8 1.16 3.03 0 4.33-2.63 5.29-5.14 5.56.4.35.76 1.03.76 2.08 0 1.5-.01 2.71-.01 3.08 0 .3.2.65.78.54 4.47-1.49 7.69-5.7 7.69-10.67C23.25 5.48 18.27.5 12 .5Z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.451-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644Z" />
    </svg>
  );
}

function ArrowUpRightIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  );
}

export default function App() {
  return (
    <main className="mx-auto flex min-h-svh w-full max-w-2xl flex-col justify-center px-5 py-14 sm:px-8 lg:py-20">
      <div className="w-full space-y-4">
        <Card ui={{ body: "p-6 sm:p-8" }}>
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <img
                src="/avatar.jpg"
                alt="星星魔法术的头像"
                width="80"
                height="80"
                className="size-16 shrink-0 rounded-[1.4rem] border border-white/15 object-cover shadow-[0_12px_32px_rgb(0_0_0/0.45)] sm:size-20"
              />
              <div className="min-w-0">
                <h1 className="text-2xl font-semibold tracking-[-0.03em] text-ui-ink sm:text-[1.75rem]">
                  星星魔法术
                </h1>
                <p className="mt-0.5 text-sm text-ui-ink/50">
                  @xingxingmofashu
                </p>
              </div>
            </div>

            <span className="ui-glass-chip hidden shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] tracking-[0.12em] text-ui-ink/55 sm:inline-flex">
              <span className="size-1.5 rounded-full bg-ui-ink/70" />
              正在构建
            </span>
          </div>

          <p className="mt-6 text-balance text-lg font-medium leading-8 tracking-[-0.01em] text-ui-ink/90 sm:text-xl">
            独立开发者，把想法做成能用的东西。
          </p>
          <p className="mt-2 text-sm leading-7 text-ui-ink/50">
            Web · iOS · macOS · 开发者工具
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5">
            {socials.map((social) => (
              <Button
                key={social.label}
                size="lg"
                leadingIcon={social.icon}
                nativeButton={false}
                render={
                  <a href={social.href} target="_blank" rel="noreferrer" />
                }
              >
                {social.label}
              </Button>
            ))}
          </div>
        </Card>

        <Card ui={{ body: "p-5 sm:p-7" }}>
          <Tabs
            aria-label="个人介绍"
            defaultValue="about"
            size="md"
            className="w-full"
            ui={{ list: "mx-auto" }}
            items={[
              {
                value: "about",
                label: "关于",
                content: (
                  <div className="space-y-4">
                    <p className="text-sm leading-7 text-ui-ink/65">
                      我是星星魔法术，一名独立开发者。用 TypeScript、Swift
                      和一点设计，把想法做成能用的工具，从 Web 应用到 iOS / macOS
                      小工具，再到开源组件库。
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {facts.map((fact) => (
                        <span
                          key={fact}
                          className="ui-glass-chip rounded-full px-2.5 py-1 text-[11px] text-ui-ink/50"
                        >
                          {fact}
                        </span>
                      ))}
                    </div>
                  </div>
                ),
              },
              {
                value: "now",
                label: "现在",
                content: (
                  <ul className="space-y-3">
                    {nowItems.map((item) => (
                      <li
                        key={item}
                        className="flex gap-2.5 text-sm leading-6 text-ui-ink/65"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[9px] size-1 shrink-0 rounded-full bg-ui-ink/35"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ),
              },
              {
                value: "stack",
                label: "技术栈",
                content: (
                  <div className="grid gap-4 sm:grid-cols-2">
                    {skillGroups.map((group) => (
                      <div key={group.title}>
                        <p className="text-[11px] text-ui-ink/40">
                          {group.title}
                        </p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {group.items.map((skill) => (
                            <span
                              key={skill}
                              className="ui-glass-chip rounded-full px-2.5 py-1 text-[11px] text-ui-ink/55"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ),
              },
            ]}
          />
        </Card>

        <Card ui={{ body: "p-3 sm:p-4" }}>
          <div className="flex items-center justify-between px-3 pb-2 pt-1">
            <h2 className="text-[11px] font-medium tracking-[0.18em] text-ui-ink/40">
              项目
            </h2>
            <span className="text-[11px] text-ui-ink/35">近期作品</span>
          </div>

          <ul className="space-y-1">
            {projects.map((project, index) => (
              <li key={project.name}>
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-3 rounded-2xl px-3 py-3 transition-colors hover:bg-ui-ink/[0.06] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ui-glass-focus"
                >
                  <span className="w-5 shrink-0 font-mono text-[11px] text-ui-ink/30">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline gap-2 text-sm font-medium text-ui-ink">
                      {project.name}
                      <span className="text-[10px] font-normal tracking-wide text-ui-ink/35">
                        {project.tag}
                      </span>
                    </span>
                    <span className="mt-0.5 block text-xs leading-5 text-ui-ink/50">
                      {project.description}
                    </span>
                  </span>
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-ui-glass-border/70 bg-ui-glass-surface text-ui-ink/50 transition-all group-hover:border-ui-ink/25 group-hover:text-ui-ink [&_svg]:size-3.5">
                    <ArrowUpRightIcon />
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <a
            href="https://github.com/xingxingmofashu"
            target="_blank"
            rel="noreferrer"
            className="mt-2 flex items-center justify-center gap-1 rounded-full border-t border-ui-glass-border/50 px-3 py-2.5 text-[11px] text-ui-ink/40 transition-colors hover:text-ui-ink/70"
          >
            在 GitHub 查看全部项目
            <span aria-hidden="true">↗</span>
          </a>
        </Card>
      </div>

      <footer className="mx-auto mt-6 flex w-full items-center justify-between px-2 text-[11px] text-ui-ink/40">
        <span>© 2026 星星魔法术</span>
        <span className="font-mono uppercase tracking-[0.16em]">
          xingxingmofashu.com
        </span>
      </footer>
    </main>
  );
}
