import type { Register } from 'claude-code'

// "claude-opus-5-5" -> "opus 5.5", "claude-sonnet-5-5-20261101" -> "sonnet 5.5"; anything else as given
export function short(model: string): string {
  const m = /^claude-([a-z]+)-(\d+)(?:-(\d{1,2}))?(?:-\d{8})?(\[.*\])?$/.exec(model)
  return m ? `${m[1]} ${m[2]}${m[3] ? '.' + m[3] : ''}${m[4] ?? ''}` : model
}

// "[opus 5.5 · high]": the effort the last request carried, else the one set for the agent, else none
export function tag(model: string, effort?: string | number): string {
  return `[${short(model)}${effort != null ? ' · ' + effort : ''}]`
}

export const register: Register = (on) => {
  on('ui.render', { component: 'AgentRow' }, ($, e, next) => {
    const model = e.props.model
    if (!model) return next(e)
    const effort = e.props.lastRequest?.effort ?? e.props.effort
    return next({ ...e, props: { ...e.props, label: `${tag(model, effort)} ${e.props.label}` } })
  })
}
