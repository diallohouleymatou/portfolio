export interface Tool {
  name: string
  description: string
  category: string
  link?: string
  icon?: string
}

export const tools: Tool[] = [
  // Hardware
  {
    name: 'ThinkPad T14 Gen 3',
    description: 'uses.hardware.laptop_desc',
    category: 'Hardware',
    icon: 'i-heroicons-computer-desktop'
  },
  {
    name: 'Dell 27" 4K',
    description: 'uses.hardware.monitor_desc',
    category: 'Hardware',
    icon: 'i-heroicons-computer-desktop'
  },
  
  // OS & Terminal
  {
    name: 'Ubuntu 24.10',
    description: 'uses.os.ubuntu_desc',
    category: 'OS',
    icon: 'i-logos-ubuntu'
  },
  {
    name: 'Warp Terminal',
    description: 'uses.os.warp_desc',
    category: 'OS',
    icon: 'i-heroicons-command-line'
  },

  // Editor
  {
    name: 'JetBrains IDEs',
    description: 'uses.editor.jetbrains_desc',
    category: 'Editor',
    icon: 'i-logos-intellij-idea'
  },
  {
    name: 'JetBrains Mono',
    description: 'uses.editor.font_desc',
    category: 'Editor',
    icon: 'i-heroicons-pencil-square'
  },

  // AI Stack
  {
    name: 'Gemini 3',
    description: 'uses.ai.gemini_desc',
    category: 'AI',
    icon: 'i-logos-google-gemini'
  },
  {
    name: 'Claude 4.5 Opus',
    description: 'uses.ai.claude_desc',
    category: 'AI',
    icon: 'i-simple-icons-anthropic'
  },

  // Stack (Focus on primary stack, removed Nuxt 4 as requested)
  {
    name: 'Spring Boot',
    description: 'uses.stack.spring_desc',
    category: 'Stack',
    icon: 'i-logos-spring-icon'
  },
  {
    name: 'Odoo',
    description: 'uses.stack.odoo_desc',
    category: 'Stack',
    icon: 'i-simple-icons-odoo'
  },
  {
    name: 'Docker & CI/CD',
    description: 'uses.stack.devops_desc',
    category: 'Stack',
    icon: 'i-logos-docker-icon'
  }
]