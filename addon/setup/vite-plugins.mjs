import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const repoRoot = fileURLToPath(new URL('../..', import.meta.url))

export default function setupVitePlugins(options) {
  const enabled = Boolean(options?.data?.headmatter?.jupyter)
  return [
    {
      name: 'stat-lear:autostart-jupyter',
      apply: 'serve',
      configureServer(server) {
        if (!enabled) return

        const child = spawn('npm', ['run', 'jupyter'], {
          cwd: repoRoot,
          stdio: 'inherit',
          detached: true,
        })

        const stop = () => {
          if (child.exitCode !== null || child.killed) return
          try {
            process.kill(-child.pid, 'SIGTERM')
          } catch {}
        }

        server.httpServer?.once('close', stop)
        process.once('exit', stop)
      },
    },
  ]
}
