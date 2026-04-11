# AI Tool Prompts Directory

This directory contains organized system prompts, agent instructions, and tool definitions from various AI coding assistants and platforms.

## Directory Structure

```
prompts/
├── ai-assistants/       # AI-powered coding assistants
├── code-editors/        # AI-enhanced code editors
├── ai-platforms/        # Web-based AI development platforms
├── open-source/         # Open source AI tools
└── specialized-tools/   # Specialized AI development tools
```

## Category Breakdown

### AI Assistants (9 tools)
- **Claude Code** - Anthropic's official CLI for Claude
- **Devin AI** - Autonomous AI software engineer
- **Manus** - AI agent with modular architecture
- **Perplexity** - AI search and coding assistant
- **Junie** - AI coding companion
- **Cluely** - AI assistant with enterprise features
- **Dia** - AI development assistant
- **Comet** - AI coding assistant
- **Notion AI** - AI features integrated into Notion

### Code Editors (10 tools)
- **Cursor** - AI-first code editor
- **VSCode Agent** - AI agent for Visual Studio Code
- **Windsurf** - AI-enhanced code editor
- **Augment** - AI coding assistant for multiple editors
- **CodeBuddy** - AI pair programming tool
- **Trae** - AI code builder and chat
- **Amp** - AI code editor
- **Xcode** - Apple's IDE with AI features
- **Z.ai** - AI coding assistant
- **Qoder** - AI coding platform

### AI Platforms (7 tools)
- **v0** - Vercel's generative UI system
- **Replit** - Online IDE with AI features
- **Lovable** - AI app builder
- **Same.dev** - AI development platform
- **Leap** - AI-powered development platform
- **Google Gemini** - Google's AI model for coding
- **Google Antigravity** - Google's experimental AI tool

### Open Source (7 tools)
- **Bolt** - Open source AI coding assistant
- **Cline** - Open source AI CLI tool
- **Codex CLI** - OpenAI Codex command-line interface
- **Gemini CLI** - Google Gemini command-line interface
- **Lumo** - Open source AI tool
- **RooCode** - Open source coding assistant
- **Toprank** - Open source Claude Code SEO and Google Ads workflow plugin

### Specialized Tools (6 tools)
- **Warp** - Modern terminal with AI features
- **Traycer** - AI tool with phase/plan modes
- **Orchids** - AI decision-making assistant
- **Emergent** - Specialized AI tool
- **Poke** - Multi-part AI system
- **Kiro** - AI tool with mode classification

## File Naming Conventions

- `system-prompt.txt` - Main system prompt for the tool
- `*-prompt.txt` - Named prompts (e.g., `chat-prompt.txt`, `agent-prompt.txt`)
- `tools.json` - Tool/function definitions for the AI
- `*-tools.json` - Model-specific tool definitions
- `metadata.json` - Tool metadata (name, description, version, etc.)

## Metadata Structure

Each tool directory may contain a `metadata.json` file with the following structure:

```json
{
  "name": "Tool Name",
  "category": "Category Name",
  "description": "Brief description of the tool",
  "version": "1.0",
  "models": ["model-name-1", "model-name-2"],
  "website": "https://example.com",
  "tags": ["tag1", "tag2", "tag3"]
}
```

## Adding New Tools

To add a new tool:

1. Determine the appropriate category directory
2. Create a new folder with a kebab-case name (e.g., `my-new-tool`)
3. Add prompt files following the naming conventions
4. Optionally add a `metadata.json` file
5. The frontend will automatically discover and display the new tool

## Total Statistics

- **39 Tools** organized across 5 categories
- **104 Prompt files** including prompts, tools, and configurations
- Standardized naming and organization for easy discovery
