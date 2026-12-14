import React from 'react'
import { FlaskConical } from 'lucide-react'

export default function DemoNotice() {
  return (
    <div className="mb-4 flex items-start gap-3 rounded-lg border border-status-info/30 bg-status-info/10 px-4 py-3 text-sm text-status-info">
      <FlaskConical className="mt-0.5 h-4 w-4 shrink-0" />
      <div>
        <div className="font-medium">演示模式</div>
        <div className="mt-0.5 text-text-secondary">
          当前页面使用本地 mock 数据，不连接真实数据库、支付或微信接口。数据和操作仅在浏览器内展示，刷新后重置。
        </div>
      </div>
    </div>
  )
}
