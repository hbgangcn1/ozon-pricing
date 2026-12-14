export const demoProducts = [
  {
    id: 1,
    name: '折叠露营桌',
    category: '户外家居',
    unit_price: 89,
    weight_g: 3200,
    length_cm: 60,
    width_cm: 40,
    height_cm: 8,
    is_cylinder: 'regular',
    has_battery: false,
    has_liquid: false,
    commission_category_id: 1,
    commission_rate: 0.12,
    target_profit_margin: 0.25,
  },
  {
    id: 2,
    name: '车载手机支架',
    category: '汽车用品',
    unit_price: 26,
    weight_g: 180,
    length_cm: 12,
    width_cm: 9,
    height_cm: 6,
    is_cylinder: 'regular',
    has_battery: false,
    has_liquid: false,
    commission_category_id: 2,
    commission_rate: 0.15,
    target_profit_margin: 0.3,
  },
  {
    id: 3,
    name: '无线蓝牙耳机',
    category: '消费电子',
    unit_price: 68,
    weight_g: 95,
    length_cm: 10,
    width_cm: 8,
    height_cm: 4,
    is_cylinder: 'regular',
    has_battery: true,
    has_liquid: false,
    commission_category_id: 3,
    commission_rate: 0.1,
    target_profit_margin: 0.22,
  },
  {
    id: 4,
    name: '不锈钢保温杯',
    category: '生活日用',
    unit_price: 42,
    weight_g: 350,
    length_cm: 24,
    width_cm: 7,
    height_cm: 7,
    is_cylinder: 'cylinder',
    cylinder_diameter: 7,
    cylinder_length: 24,
    has_battery: false,
    has_liquid: false,
    commission_category_id: 1,
    commission_rate: 0.12,
    target_profit_margin: 0.28,
  },
]

export const demoLogistics = [
  {
    id: 1, name: '俄速通 陆运经济', type: 'land', fulfillment_type: 'rfbs', destination: 'RU',
    delivery_method: 'pickup', min_days: 14, max_days: 22, base_fee: 18.5, continue_fee: 0.035,
    continue_unit: '1g', allow_battery: true, allow_liquid: false, is_active: true, is_smart: 0,
    scoring_group: 'economy', fee_mode: 'base_plus_continue',
  },
  {
    id: 2, name: '俄速通 陆运标准', type: 'land', fulfillment_type: 'rfbs', destination: 'RU',
    delivery_method: 'door', min_days: 10, max_days: 16, base_fee: 26, continue_fee: 0.05,
    continue_unit: '1g', allow_battery: true, allow_liquid: true, is_active: true, is_smart: 1,
    scoring_group: 'standard', fee_mode: 'base_plus_continue',
  },
  {
    id: 3, name: 'CEL 空运经济', type: 'air', fulfillment_type: 'rfbs', destination: 'RU',
    delivery_method: 'pickup', min_days: 7, max_days: 12, base_fee: 42, continue_fee: 0.08,
    continue_unit: '1g', allow_battery: false, allow_liquid: false, is_active: true, is_smart: 0,
    scoring_group: 'economy', fee_mode: 'base_plus_continue',
  },
  {
    id: 4, name: 'GUOO 空运优先', type: 'air', fulfillment_type: 'fbp', destination: 'RU',
    delivery_method: 'door', min_days: 4, max_days: 8, base_fee: 58, continue_fee: 0.11,
    continue_unit: '1g', allow_battery: false, allow_liquid: false, is_active: true, is_smart: 1,
    scoring_group: 'express', fee_mode: 'base_plus_continue',
  },
  {
    id: 5, name: 'Ural 陆运大件', type: 'land', fulfillment_type: 'fbp', destination: 'KZ',
    delivery_method: 'pickup', min_days: 16, max_days: 26, base_fee: 30, continue_fee: 0.028,
    continue_unit: '1g', allow_battery: true, allow_liquid: false, is_active: false, is_smart: 0,
    scoring_group: 'economy', fee_mode: 'base_plus_continue',
  },
]

export const demoPlans = [
  {
    id: 1, code: 'free', plan_code: 'free', name: '免费版',
    display_price_month: 0, display_price_year: 0,
    actual_price_month: 0, effective_price_month: 0, actual_price_year: 0, effective_price_year: 0,
    calc_limit: 10, logistics_limit: 1,
    features: ['每天 10 次定价计算', '1 条物流规则', '基础成本拆分'],
  },
  {
    id: 2, code: 'professional', plan_code: 'professional', name: '专业版',
    display_price_month: 79, display_price_year: 799,
    actual_price_month: 99, effective_price_month: 79, actual_price_year: 999, effective_price_year: 799,
    calc_limit: -1, logistics_limit: 999,
    features: ['无限次定价计算', '完整物流规则库', '佣金类目与利润反推'],
  },
  {
    id: 3, code: 'enterprise', plan_code: 'enterprise', name: '企业版',
    display_price_month: 259, display_price_year: 2599,
    actual_price_month: 299, effective_price_month: 259, actual_price_year: 2999, effective_price_year: 2599,
    calc_limit: -1, logistics_limit: -1,
    features: ['团队账号与权限', '批量导入与导出', '专属部署支持'],
  },
]

export const demoCurrentSubscription = {
  plan_code: 'professional',
  plan_name: '专业版',
  calc_limit: -1,
  logistics_limit: 999,
}

export const demoTrialStatus = {
  can_claim: false,
  status: 'used',
  trial_used: 1,
  days_left: 0,
}

export const demoCommissionCategories = [
  { id: 1, name: '家居日用', rate: 0.12 },
  { id: 2, name: '汽车用品', rate: 0.15 },
  { id: 3, name: '消费电子', rate: 0.1 },
]

export const demoSettings = {
  open_registration: false,
}

export const demoPricingResult = {
  exchange_rates: { rub_cny: 0.078, usd_cny: 7.18 },
  price_priority: {
    land: {
      is_available: true, price_cny: 129.9, logistics_name: '俄速通 陆运经济',
      logistics_cost: 42.5, days_min: 14, days_max: 22, profit_margin_pct: 28.4,
      avg_cost: 45.2, saved_cost: 2.7, avg_days: 17, saved_days: 1.5,
      breakdown: [
        { name: '采购成本', value: 89 },
        { name: '物流运费', value: 42.5 },
        { name: '平台佣金', value: 15.6 },
        { name: '净利润', value: 36.9 },
      ],
    },
    air: {
      is_available: true, price_cny: 149.9, logistics_name: 'CEL 空运经济',
      logistics_cost: 61.2, days_min: 7, days_max: 12, profit_margin_pct: 25.1,
      avg_cost: 64.5, saved_cost: 3.3, avg_days: 9, saved_days: 1.2,
      breakdown: [
        { name: '采购成本', value: 89 },
        { name: '物流运费', value: 61.2 },
        { name: '平台佣金', value: 18 },
        { name: '净利润', value: 37.6 },
      ],
    },
  },
  speed_priority: {
    land: {
      is_available: true, price_cny: 139.9, logistics_name: '俄速通 陆运标准',
      logistics_cost: 50.1, days_min: 10, days_max: 16, profit_margin_pct: 26.2,
      avg_cost: 52.4, saved_cost: 2.3, avg_days: 13, saved_days: 1.4,
      breakdown: [],
    },
    air: {
      is_available: true, price_cny: 159.9, logistics_name: 'GUOO 空运优先',
      logistics_cost: 68.3, days_min: 4, days_max: 8, profit_margin_pct: 23.8,
      avg_cost: 70.5, saved_cost: 2.2, avg_days: 6, saved_days: 1.1,
      breakdown: [],
    },
  },
}

const emptyGroup = {
  price_priority: { land: { is_available: false }, air: { is_available: false } },
  speed_priority: { land: { is_available: false }, air: { is_available: false } },
}

export const demoGroupedResult = {
  exchange_rates: { rub_cny: 0.078, usd_cny: 7.18 },
  rfbs_ru: demoPricingResult,
  rfbs_cis: emptyGroup,
  fbp_ru: emptyGroup,
  fbp_cis: emptyGroup,
}

export const demoStatisticsOverview = {
  total_users: 128,
  active_users: 42,
  total_orders: 356,
  monthly_revenue: 18600,
}
