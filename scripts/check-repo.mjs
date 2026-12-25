// Guards this public repo. Run by the git hooks in scripts/hooks, or by hand:
//   node scripts/check-repo.mjs              every file, and that each skill is registered
//   node scripts/check-repo.mjs --file <f>   one file only (the commit-msg hook uses it)
//
// Private names (projects, companies, people, servers) are never listed here:
// they live in ~/.claude/private-names.txt, one per line, # for comments.
import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const namesFile = process.env.PRIVATE_NAMES || join(homedir(), '.claude', 'private-names.txt')
const problems = []

if (!existsSync(namesFile)) {
  console.error(`check-repo: ${namesFile} is missing. Create it with one private name per line, then try again.`)
  process.exit(1)
}
const names = readFileSync(namesFile, 'utf8').split(/\r?\n/).map(s => s.trim()).filter(s => s && !s.startsWith('#'))
if (!names.length) { console.error(`check-repo: ${namesFile} has no names in it.`); process.exit(1) }

const escape = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const rules = [
  // whole words, so a short name does not match inside another word
  ...names.map(n => ['private name', new RegExp(`(?<![\\p{L}\\p{N}])${escape(n)}(?![\\p{L}\\p{N}])`, 'iu')]),
  ['email address', /[\w.+-]+@(?!example\.|users\.noreply\.github\.com|anthropic\.com)[\w-]+\.[a-z]{2,}/i],
  ['home folder path', /(?:[a-z]:[\\/]users[\\/]|\/(?:home|Users)\/)(?!<|you\b|name\b)[\w.-]+/i],
  ['internal address', /\b(?:10\.\d{1,3}|192\.168|172\.(?:1[6-9]|2\d|3[01]))\.\d{1,3}\.\d{1,3}\b/],
  ['key', /-----BEGIN [A-Z ]*PRIVATE KEY-----|\bAKIA[0-9A-Z]{16}\b|\bgh[pousr]_\w{30,}|\bsk-[\w-]{20,}/],
]

function scan(label, text) {
  text.split(/\r?\n/).forEach((line, i) => {
    // the matched text is not printed: this output may be pasted elsewhere
    for (const [what, re] of rules) if (re.test(line)) problems.push(`${label}:${i + 1}: ${what}`)
  })
}

const one = process.argv.indexOf('--file')
if (one > 0) {
  scan(process.argv[one + 1], readFileSync(process.argv[one + 1], 'utf8'))
} else {
  const git = (...a) => execFileSync('git', ['-C', root, ...a], { encoding: 'utf8', maxBuffer: 1 << 26 })
  // what the commit will hold (the index), then files not added yet
  for (const f of git('ls-files', '-z').split('\0').filter(Boolean)) { scan(f, f); scan(f, git('show', `:${f}`)) }
  for (const f of git('ls-files', '-z', '--others', '--modified', '--exclude-standard').split('\0').filter(Boolean))
    if (existsSync(join(root, f))) { scan(f, f); scan(f, readFileSync(join(root, f), 'utf8')) }

  const read = f => readFileSync(join(root, f), 'utf8')
  const listed = JSON.parse(read('.claude-plugin/plugin.json')).skills
  const readme = read('README.md'), overview = read('docs/overview.html')
  for (const group of readdirSync(join(root, 'skills'))) for (const s of readdirSync(join(root, 'skills', group))) {
    if (!existsSync(join(root, 'skills', group, s, 'SKILL.md'))) continue
    if (!listed.includes(`./skills/${group}/${s}`)) problems.push(`${s}: not in .claude-plugin/plugin.json`)
    if (!readme.includes(`skills/${group}/${s}/SKILL.md`)) problems.push(`${s}: not in README.md`)
    if (!overview.includes(`<code>${s}</code>`)) problems.push(`${s}: not in docs/overview.html`)
  }
}

if (problems.length) {
  console.error('check-repo: this repo is public. Fix these first:\n' + [...new Set(problems)].map(p => '  ' + p).join('\n'))
  process.exit(1)
}
console.log('check-repo: ok')
