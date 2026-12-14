import {
  demoCommissionCategories,
  demoCurrentSubscription,
  demoGroupedResult,
  demoLogistics,
  demoPlans,
  demoPricingResult,
  demoProducts,
  demoSettings,
  demoStatisticsOverview,
  demoTrialStatus,
} from './demoData'
import { DEMO_TOKEN, DEMO_USER } from './demoMode'

function response(data, config) {
  return Promise.resolve({
    data,
    status: 200,
    statusText: 'OK',
    headers: {},
    config,
    request: null,
  })
}

function requestPath(config) {
  const raw = config.url || ''
  return raw.split('?')[0].replace(/^https?:\/\/[^/]+/, '').replace(/^\/api/, '')
}

function requestBody(config) {
  if (!config.data) return {}
  if (typeof config.data === 'string') {
    try { return JSON.parse(config.data) } catch { return {} }
  }
  return config.data
}

function nextId(items) {
  return items.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1
}

export function demoAdapter(config) {
  const method = (config.method || 'get').toLowerCase()
  const path = requestPath(config)
  const body = requestBody(config)

  if (path === '/auth/login') {
    return response({ access_token: DEMO_TOKEN, user: DEMO_USER }, config)
  }
  if (path === '/auth/me') return response(DEMO_USER, config)
  if (path === '/auth/refresh-access') return response({ access_token: DEMO_TOKEN }, config)
  if (path === '/auth/logout') return response({}, config)
  if (path === '/auth/change-password') return response({}, config)
  if (path === '/auth/security-question') return response({}, config)

  if (path === '/settings' && method === 'get') return response(demoSettings, config)
  if (path.startsWith('/settings')) return response({}, config)

  if (path === '/commission-categories' && method === 'get') return response(demoCommissionCategories, config)
  if (path.startsWith('/commission-categories')) return response({ id: 99, ...body }, config)

  if (path === '/products' && method === 'get') return response(demoProducts, config)
  if (path === '/products' && method === 'post') {
    return response({ id: nextId(demoProducts), ...body }, config)
  }
  if (path.startsWith('/products/import')) return response({ imported: 0, updated: 0, errors: [] }, config)
  if (path.startsWith('/products/') && method === 'put') return response({ ...body, id: Number(path.split('/').pop()) }, config)
  if (path.startsWith('/products/') && method === 'delete') return response({}, config)
  if (path.startsWith('/products')) return response(demoProducts, config)

  if (path === '/logistics' && method === 'get') {
    const params = config.params || {}
    const hasPaging = Object.keys(params).length > 0
    if (!hasPaging) return response(demoLogistics, config)
    return response({ items: demoLogistics, total: demoLogistics.length, page: 1, page_size: 50 }, config)
  }
  if (path === '/logistics' && method === 'post') {
    return response({ id: nextId(demoLogistics), ...body }, config)
  }
  if (path === '/logistics/batch-delete') return response({}, config)
  if (path.startsWith('/logistics/') && path.endsWith('/toggle-transport')) return response({}, config)
  if (path.startsWith('/logistics/') && method === 'put') {
    const id = Number(path.split('/').pop())
    const item = demoLogistics.find((row) => row.id === id) || {}
    return response({ ...item, ...body, id }, config)
  }
  if (path.startsWith('/logistics/') && method === 'delete') return response({}, config)
  if (path.startsWith('/logistics-pool')) return response({ items: [], total: 0 }, config)
  if (path.startsWith('/logistics')) return response(demoLogistics, config)

  if (path === '/pricing/calculate') return response(demoPricingResult, config)
  if (path === '/pricing/calculate-grouped') return response(demoGroupedResult, config)

  if (path === '/subscriptions/plans' && method === 'get') return response(demoPlans, config)
  if (path === '/subscriptions/current') return response(demoCurrentSubscription, config)
  if (path === '/subscriptions/trial/status') return response(demoTrialStatus, config)
  if (path === '/subscriptions/trial/claim') return response(demoTrialStatus, config)
  if (path.startsWith('/subscriptions')) return response({}, config)

  if (path.startsWith('/statistics/overview')) return response(demoStatisticsOverview, config)
  if (path.startsWith('/statistics')) return response({ items: [], total: 0 }, config)
  if (path.startsWith('/admin/users')) return response({ items: [], total: 0 }, config)
  if (path.startsWith('/admin')) return response({}, config)
  if (path.startsWith('/orders')) return response({ items: [], total: 0 }, config)
  if (path.startsWith('/payments')) return response({}, config)
  if (path.startsWith('/subscriptions/')) return response({}, config)

  if (method === 'get') return response([], config)
  return response({ success: true }, config)
}
