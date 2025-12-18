import fs from 'fs';
import path from 'path';
import { Prompt, Tool } from './types';

// Try public/prompts first (for Vercel), fallback to ../prompts (for local dev)
const PROMPTS_DIR = fs.existsSync(path.join(process.cwd(), 'public', 'prompts'))
  ? path.join(process.cwd(), 'public', 'prompts')
  : path.join(process.cwd(), '..', 'prompts');

const EXCLUDED_DIRS = ['.git', '.github', 'assets', 'node_modules', 'prompt-directory'];
const EXCLUDED_FILES = ['metadata.json', 'README.md', '.DS_Store'];

function slugify(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function getCategoryDisplayName(categoryFolder: string): string {
  const categoryMap: Record<string, string> = {
    'ai-assistants': 'AI Assistants',
    'code-editors': 'Code Editors',
    'ai-platforms': 'AI Platforms',
    'open-source': 'Open Source',
    'specialized-tools': 'Specialized Tools',
  };
  return categoryMap[categoryFolder] || 'Other';
}

function getToolDisplayName(toolFolder: string): string {
  // Convert kebab-case to Title Case
  return toolFolder
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function readPromptsFromDir(dirPath: string, toolName: string, category: string): Prompt[] {
  const prompts: Prompt[] = [];

  try {
    const items = fs.readdirSync(dirPath);

    for (const item of items) {
      // Skip excluded files
      if (EXCLUDED_FILES.includes(item)) continue;

      const itemPath = path.join(dirPath, item);
      const stat = fs.statSync(itemPath);

      if (stat.isFile() && (item.endsWith('.txt') || item.endsWith('.md') || item.endsWith('.yaml'))) {
        try {
          const content = fs.readFileSync(itemPath, 'utf-8');
          const name = item.replace(/\.(txt|md|yaml)$/, '');

          prompts.push({
            id: slugify(`${toolName}-${name}`),
            name: getToolDisplayName(name),
            filename: item,
            content,
            tool: toolName,
            category,
            path: itemPath,
          });
        } catch {
          // Skip files that can't be read
        }
      }
    }
  } catch {
    // Skip directories that can't be read
  }

  return prompts;
}

export function getAllTools(): Tool[] {
  const tools: Tool[] = [];

  try {
    // Read category directories
    const categoryDirs = fs.readdirSync(PROMPTS_DIR);

    for (const categoryDir of categoryDirs) {
      if (EXCLUDED_DIRS.includes(categoryDir)) continue;

      const categoryPath = path.join(PROMPTS_DIR, categoryDir);
      const categoryStat = fs.statSync(categoryPath);

      if (!categoryStat.isDirectory()) continue;

      const category = getCategoryDisplayName(categoryDir);

      // Read tool directories within each category
      const toolDirs = fs.readdirSync(categoryPath);

      for (const toolDir of toolDirs) {
        const toolPath = path.join(categoryPath, toolDir);
        const toolStat = fs.statSync(toolPath);

        if (!toolStat.isDirectory()) continue;

        const toolName = getToolDisplayName(toolDir);
        const prompts = readPromptsFromDir(toolPath, toolName, category);

        if (prompts.length > 0) {
          tools.push({
            id: slugify(toolDir),
            name: toolName,
            category,
            prompts,
            promptCount: prompts.length,
          });
        }
      }
    }
  } catch (error) {
    console.error('Error reading prompts directory:', error);
  }

  return tools.sort((a, b) => a.name.localeCompare(b.name));
}

export function getToolBySlug(slug: string): Tool | undefined {
  const tools = getAllTools();
  return tools.find(t => t.id === slug);
}

export function getPromptById(toolSlug: string, promptId: string): Prompt | undefined {
  const tool = getToolBySlug(toolSlug);
  if (!tool) return undefined;
  return tool.prompts.find(p => p.id === promptId);
}

export function searchPrompts(query: string): Prompt[] {
  const tools = getAllTools();
  const allPrompts = tools.flatMap(t => t.prompts);
  const lowerQuery = query.toLowerCase();

  return allPrompts.filter(
    p =>
      p.name.toLowerCase().includes(lowerQuery) ||
      p.tool.toLowerCase().includes(lowerQuery) ||
      p.content.toLowerCase().includes(lowerQuery)
  );
}

export function getAllCategories(): string[] {
  const tools = getAllTools();
  const categories = new Set(tools.map(t => t.category));
  return Array.from(categories).sort();
}

export function getToolsByCategory(category: string): Tool[] {
  const tools = getAllTools();
  return tools.filter(t => t.category === category);
}
