import { modernClassic } from './modernClassic'
import type { TemplateConfig } from './modernClassic'

// Template registry — add new templates here to make them available throughout the app
export const TEMPLATES: Record<string, TemplateConfig> = {
  'modern-classic': modernClassic,
}

export type { TemplateConfig, TemplateSection, TemplateField } from './modernClassic'
