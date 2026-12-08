import fs from 'node:fs';
import path from 'node:path';

/**
 * 版本快照归档工具（严禁覆盖历史版本）
 * 用法：node scripts/snapshot-version.mjs V1.1 "本次修改摘要"
 */
const version = process.argv[2];
const summary = process.argv.slice(3).join(' ') || '常规更新与优化';

if (!version || !/^V\d+\.\d+(\.\d+)?$/i.test(version)) {
  console.error('请提供规范的版本号，例如：npm.cmd run version:save -- V1.1 "修改说明"');
  process.exit(1);
}

const normalizedVersion = version.toUpperCase();
const rootDir = process.cwd();
const targetDir = path.join(rootDir, 'versions', normalizedVersion);

if (fs.existsSync(targetDir)) {
  console.error(`版本目录 versions/${normalizedVersion} 已存在！为防止覆盖历史版本，请使用递增的新版本号。`);
  process.exit(1);
}

const itemsToCopy = [
  'src',
  'public',
  'workers',
  'astro.config.ts',
  'package.json',
  'tsconfig.json',
  'README.md',
  '.github',
];

fs.mkdirSync(targetDir, { recursive: true });

for (const item of itemsToCopy) {
  const srcPath = path.join(rootDir, item);
  if (fs.existsSync(srcPath)) {
    fs.cpSync(srcPath, path.join(targetDir, item), { recursive: true });
  }
}

const changelogPath = path.join(rootDir, '版本记录.md');
const now = new Date();
const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
  now.getDate()
).padStart(2, '0')}`;

const entry = `\n## ${normalizedVersion}（${dateStr}）\n- 快照路径：\`versions/${normalizedVersion}/\`\n- 改动摘要：${summary}\n`;

if (fs.existsSync(changelogPath)) {
  fs.appendFileSync(changelogPath, entry, 'utf8');
} else {
  fs.writeFileSync(
    changelogPath,
    `# 版本留存与变更记录\n\n所有历史版本快照统一保存在 \`versions/\` 目录中，只新增、不删除、不覆盖，随时可回退。\n${entry}`,
    'utf8'
  );
}

console.log(`已成功归档快照：versions/${normalizedVersion}/，并已记录至 版本记录.md`);
