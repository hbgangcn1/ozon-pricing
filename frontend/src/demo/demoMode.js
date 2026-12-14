export const DEMO_MODE = import.meta.env.VITE_DEMO === 'true'

export const DEMO_TOKEN = 'demo-session-token'

export const DEMO_USER = {
  id: 1,
  username: 'demo',
  role: 'user',
  subscription_type: 'professional',
  user_type: 'professional',
  remaining_calculations: 999,
  has_security_question: true,
  trial_used: 1,
  trial_started_at: 0,
  trial_expires_at: 0,
  trial_plan_at_start: 'professional',
}
