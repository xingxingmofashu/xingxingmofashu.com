import { Button, Card } from "@xingxingmofashu/ui";

const socials = [
  { label: "GitHub", href: "https://github.com/xingxingmofashu" },
  { label: "X", href: "https://x.com/xingxingmofashu" },
];

const projects = [
  {
    name: "@xingxingmofashu/ui",
    description: "Liquid Glass React 组件库与文档",
    href: "https://ui.xingxingmofashu.com/",
  },
  {
    name: "pindou",
    description: "拼豆图纸编辑器与分享社区",
    href: "https://xingxing-pindou.vercel.app",
  },
  {
    name: "Wallhaven",
    description: "原生 iOS Wallhaven 壁纸浏览器",
    href: "https://github.com/xingxingmofashu/Wallhaven",
  },
  {
    name: "VideoWallpaper",
    description: "macOS 视频壁纸命令行工具",
    href: "https://github.com/xingxingmofashu/VideoWallpaper",
  },
];

export default function App() {
  return (
    <main className="mx-auto flex min-h-svh w-full max-w-xl flex-col justify-center px-5 py-12 text-ui-ink">
      <Card>
        <div className="flex items-center gap-4">
          <img
            src="/avatar.jpg"
            alt="星星魔法术的头像"
            width="64"
            height="64"
            className="size-16 shrink-0 rounded-2xl object-cover"
          />
          <div className="min-w-0">
            <h1 className="text-xl font-semibold tracking-[-0.02em] text-ui-ink">
              星星魔法术
            </h1>
            <p className="text-sm text-ui-ink/55">@xingxingmofashu</p>
          </div>
        </div>

        <p className="mt-5 text-[15px] leading-7 text-ui-ink/75">
          独立开发者，把想法做成能用的东西。
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {socials.map((social) => (
            <Button
              key={social.label}
              size="sm"
              nativeButton={false}
              render={
                <a href={social.href} target="_blank" rel="noreferrer" />
              }
            >
              {social.label}
            </Button>
          ))}
        </div>

        <section
          aria-labelledby="projects-heading"
          className="mt-6 border-t border-ui-glass-border/60 pt-5"
        >
          <h2
            id="projects-heading"
            className="text-xs font-medium uppercase tracking-[0.16em] text-ui-ink/45"
          >
            项目
          </h2>
          <ul className="mt-2">
            {projects.map((project) => (
              <li key={project.name}>
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  className="-mx-3 flex flex-col gap-0.5 rounded-2xl px-3 py-2.5 transition-colors hover:bg-ui-ink/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ui-glass-focus"
                >
                  <span className="text-sm font-medium text-ui-ink">
                    {project.name}
                    <span
                      aria-hidden="true"
                      className="ml-1 font-normal text-ui-ink/40"
                    >
                      ↗
                    </span>
                  </span>
                  <span className="text-xs leading-5 text-ui-ink/55">
                    {project.description}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </Card>

      <p className="mt-5 text-center text-xs text-ui-ink/45">© 2026 星星魔法术</p>
    </main>
  );
}
