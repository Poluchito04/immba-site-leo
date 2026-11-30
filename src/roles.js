/** Who can do what. Mirrors the database rules (schema.sql policies, v6 can_trade, v7 advance_order);
 *  the database is what enforces them, this table only explains them. */
export const ROLES = [
  ['visitor', 'Visitor', '訪客'],
  ['pending', 'Pending admin', '待審核管理員'],
  ['member', 'Member', '會員'],
  ['admin', 'Admin', '管理員'],
  ['super_admin', 'Super admin', '最高管理員'],
]
const ALL = ROLES.map((r) => r[0])
const TRADERS = ['member', 'admin', 'super_admin']
const STAFF = ['admin', 'super_admin']
const SUPER = ['super_admin']

export const PERMISSIONS = [
  ['browse', 'Browse public pages and approved listings', '瀏覽公開頁面與已核准商品', ALL],
  ['trade', 'Buy, sell and manage own listings and orders', '買賣並管理自己的商品與訂單', TRADERS],
  ['moderate', 'Approve or reject marketplace listings', '核准或退回市集商品', STAFF],
  ['content', 'Edit news, faculty, alumni, pages and documents', '編輯公告、師資、系友、頁面與文件', STAFF],
  ['orders', 'See every order and export the CSV report', '查看所有訂單並匯出 CSV 報表', STAFF],
  ['payments', 'Confirm that a payment arrived', '確認款項已收到', STAFF],
  ['settings', 'Change fees and payment instructions', '變更手續費與付款說明', SUPER],
  ['admins', 'Approve or remove administrators', '核准或移除管理員', SUPER],
]

export const can = (role, key) => Boolean(PERMISSIONS.find((p) => p[0] === key)?.[3].includes(role))

/** `t(en, zh)` picks the language. All strings are constants from this file. */
export function rolesTable(t) {
  return `<h3>${t('Roles and permissions', '角色與權限')}</h3>
  <div style="overflow-x:auto"><table><thead><tr><th>${t('What they can do', '可執行的功能')}</th>${ROLES.map(([, en, zh]) => `<th>${t(en, zh)}</th>`).join('')}</tr></thead>
  <tbody>${PERMISSIONS.map(([key, en, zh]) => `<tr><td>${t(en, zh)}</td>${ROLES.map(([r]) => `<td style="text-align:center">${can(r, key) ? `<span aria-label="${t('yes', '可以')}">✓</span>` : `<span aria-label="${t('no', '不可')}" style="color:var(--mut)">—</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
  <p>${t('These rules are enforced by the database (row-level security and server functions), not only hidden in the interface. A buyer cannot buy their own listing, and a new or edited listing is reviewed before it is public.', '這些規則由資料庫（資料列層級安全性與伺服器函式）強制執行，不只是在介面上隱藏。買家無法購買自己的商品，新增或修改的商品須經審核才會公開。')}</p>`
}
