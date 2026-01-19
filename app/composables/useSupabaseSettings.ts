export const useSupabaseSettings = () => {
  const { $supabase } = useNuxtApp()
  const isMaintenanceMode = useState('maintenance_mode', () => false)
  const websiteTheme = useState('website_theme', () => 'light')
  const projectVisibility = useState<Record<string, boolean>>('project_visibility', () => ({}))

  const fetchSettings = async () => {
    const { data } = await $supabase
      .from('settings')
      .select('maintenance_mode, website_theme, project_visibility')
      .limit(1)
      .maybeSingle()

    if (data) {
      isMaintenanceMode.value = data.maintenance_mode ?? false
      websiteTheme.value = data.website_theme ?? 'light'
      projectVisibility.value = data.project_visibility ?? {}
    }
  }

  const subscribeSettings = () => {
    $supabase
      .channel('public:settings')
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'settings' }, (payload) => {
        const newSettings = payload.new
        if (newSettings) {
          if (newSettings.maintenance_mode !== undefined) isMaintenanceMode.value = newSettings.maintenance_mode
          if (newSettings.website_theme) websiteTheme.value = newSettings.website_theme
          if (newSettings.project_visibility) projectVisibility.value = newSettings.project_visibility
        }
      })
      .subscribe()
  }

  return {
    isMaintenanceMode,
    websiteTheme,
    projectVisibility,
    fetchSettings,
    subscribeSettings
  }
}
