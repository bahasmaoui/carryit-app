<template>
  <div class="admin">
    <!-- Sidebar -->
    <aside class="admin-sidebar">
      <div class="admin-logo">
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none">
          <rect width="32" height="32" rx="8" fill="#E5484D"/>
          <path d="M8 12l8-4 8 4v8l-8 4-8-4z" stroke="#fff" stroke-width="1.5" fill="none" stroke-linejoin="round"/>
          <path d="M16 16v8M8 12l8 4 8-4" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/>
        </svg>
        <div>
          <div class="admin-wordmark">CarryIt</div>
          <div class="admin-badge">Admin</div>
        </div>
      </div>

      <nav class="admin-nav">
        <div
          v-for="item in navItems"
          :key="item.id"
          class="admin-nav-item"
          :class="{ active: activeTab === item.id }"
          @click="activeTab = item.id"
        >
          <component :is="item.icon" :size="17"/>
          {{ item.label }}
        </div>
      </nav>

      <div class="admin-user">
        <div class="au-avatar">A</div>
        <div>
          <div class="au-name">Admin</div>
          <div class="au-role">Administrator</div>
        </div>
        <button class="logout-btn" @click="logout">
          <LogOut :size="16"/>
        </button>
      </div>
    </aside>

    <!-- Content -->
    <main class="admin-content">

      <!-- OVERVIEW -->
      <div v-if="activeTab === 'overview'" class="tab-content">
        <div class="content-header">
          <h1 class="content-title">Overview</h1>
          <div class="content-date">{{ todayStr }}</div>
        </div>

        <!-- Stat cards -->
        <div class="stats-grid">
          <div class="stat-card">
            <div class="sc-icon blue"><Users :size="20"/></div>
            <div class="sc-val">{{ auth.totalUsers }}</div>
            <div class="sc-label">Registered Users</div>
            <div class="sc-change positive">+{{ newToday }} today</div>
          </div>
          <div class="stat-card">
            <div class="sc-icon orange"><Package :size="20"/></div>
            <div class="sc-val">{{ totalParcels }}</div>
            <div class="sc-label">Parcels Posted</div>
            <div class="sc-change positive">+{{ userParcels }} user-posted</div>
          </div>
          <div class="stat-card">
            <div class="sc-icon green"><Plane :size="20"/></div>
            <div class="sc-val">{{ totalTrips }}</div>
            <div class="sc-label">Trips Completed</div>
          </div>
          <div class="stat-card">
            <div class="sc-icon red"><TrendingUp :size="20"/></div>
            <div class="sc-val">{{ totalRevenue.toLocaleString() }}</div>
            <div class="sc-label">TND Paid Out</div>
            <div class="sc-change positive">{{ platformFee }} TND platform fees</div>
          </div>
        </div>

        <!-- Activity bar chart (simple) -->
        <div class="section">
          <div class="section-title">Parcel volume (by category)</div>
          <div class="bar-chart">
            <div v-for="cat in catStats" :key="cat.name" class="bar-row">
              <div class="bar-label">{{ cat.name }}</div>
              <div class="bar-track">
                <div class="bar-fill" :style="{ width: cat.pct+'%', background: cat.color }"/>
              </div>
              <div class="bar-val">{{ cat.count }}</div>
            </div>
          </div>
        </div>

        <!-- Recent parcels -->
        <div class="section">
          <div class="section-title">Recent parcels</div>
          <div class="data-table">
            <div class="table-head">
              <span>Title</span><span>Sender</span><span>Route</span><span>Weight</span><span>Payout</span><span>Status</span>
            </div>
            <div v-for="p in recentParcels" :key="p.id" class="table-row">
              <span class="td-title">{{ p.title }}</span>
              <span class="td-meta">{{ p.sender }}</span>
              <span class="td-meta">{{ p.from && p.to ? p.from + ' → ' + p.to : 'TUN → CDG' }}</span>
              <span class="td-mono">{{ p.weight }} kg</span>
              <span class="td-pay">{{ p.pay }} TND</span>
              <span><div class="status-pill" :class="p.status === 'matched' ? 'matched' : 'open'">{{ p.status === 'matched' ? 'Matched' : 'Open' }}</div></span>
            </div>
          </div>
        </div>
      </div>

      <!-- USERS -->
      <div v-if="activeTab === 'users'" class="tab-content">
        <div class="content-header">
          <h1 class="content-title">Users</h1>
          <div class="content-sub">{{ auth.totalUsers }} registered travelers</div>
        </div>

        <div class="section">
          <div class="data-table">
            <div class="table-head">
              <span>Name</span><span>Phone</span><span>Joined</span><span>Trips</span><span>Earnings</span><span>Rating</span>
            </div>
            <div v-for="u in auth.allUsers" :key="u.id" class="table-row">
              <span style="display:flex;align-items:center;gap:8px">
                <div class="user-avatar-sm">{{ u.name.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase() }}</div>
                <strong style="font-size:13px;color:var(--ink)">{{ u.name }}</strong>
              </span>
              <span class="td-mono">{{ u.phone }}</span>
              <span class="td-meta">{{ new Date(u.joinedAt).toLocaleDateString() }}</span>
              <span class="td-mono">{{ u.trips ?? 0 }}</span>
              <span class="td-pay">{{ (u.earnings ?? 0).toLocaleString() }} TND</span>
              <span class="td-mono">{{ u.rating ?? '5.0' }} ★</span>
            </div>
            <div v-if="auth.allUsers.length === 0" class="table-empty">No users yet. Share the app to get signups!</div>
          </div>
        </div>
      </div>

      <!-- PARCELS -->
      <div v-if="activeTab === 'parcels'" class="tab-content">
        <div class="content-header">
          <h1 class="content-title">Parcels</h1>
          <div class="content-sub">{{ totalParcels }} total in the system</div>
        </div>
        <div class="section">
          <div class="data-table">
            <div class="table-head">
              <span>Title</span><span>Sender</span><span>Weight</span><span>Dims</span><span>Payout</span><span>Status</span>
            </div>
            <div v-for="p in allParcels" :key="p.id" class="table-row">
              <span class="td-title">{{ p.title }}</span>
              <span class="td-meta">{{ p.sender }}</span>
              <span class="td-mono">{{ p.weight }} kg</span>
              <span class="td-meta">{{ p.dims }}</span>
              <span class="td-pay">{{ p.pay }} TND</span>
              <span><div class="status-pill" :class="p.status === 'matched' ? 'matched' : 'open'">{{ p.status === 'matched' ? 'Matched' : 'Open' }}</div></span>
            </div>
          </div>
        </div>
      </div>

    </main>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { Users, Package, Plane, TrendingUp, LayoutDashboard, LogOut } from 'lucide-vue-next'
import { useAuthStore }   from '../stores/auth'
import { useParcelStore } from '../stores/parcels'
import { useTripStore }   from '../stores/trip'

const router  = useRouter()
const auth    = useAuthStore()
const parcels = useParcelStore()
const trip    = useTripStore()

const activeTab = ref('overview')

const navItems = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'users',    label: 'Users',    icon: Users },
  { id: 'parcels',  label: 'Parcels',  icon: Package },
]

const todayStr     = computed(() => new Date().toLocaleDateString('en-US', { weekday:'long', month:'long', day:'numeric', year:'numeric' }))
const newToday     = computed(() => auth.allUsers.filter(u => { const d = new Date(u.joinedAt); const now = new Date(); return d.toDateString() === now.toDateString() }).length)
const allParcels   = computed(() => parcels.all)
const totalParcels = computed(() => allParcels.value.length)
const userParcels  = computed(() => allParcels.value.filter(p => p.id.startsWith('u')).length)
const totalTrips   = computed(() => trip.history.length + auth.allUsers.reduce((s,u) => s + (u.trips??0), 0))
const totalRevenue = computed(() => allParcels.value.filter(p=>p.status==='matched').reduce((s,p) => s+p.pay, 0) + auth.allUsers.reduce((s,u) => s+(u.earnings??0), 0))
const platformFee  = computed(() => Math.round(totalRevenue.value * 0.05))
const recentParcels = computed(() => [...allParcels.value].slice(-6).reverse())

const CATS = ['Gift','Documents','Fragile','Food','Electronics','Clothing']
const CAT_COLORS = ['#E5484D','#3E6B8E','#C47A3A','#2FB567','#8B8BCC','#D98BC4']
const catStats = computed(() => {
  const total = allParcels.value.length || 1
  return CATS.map((name, i) => {
    const count = allParcels.value.filter(p => p.category === name.toLowerCase() || (p.tags ?? []).includes(name)).length
    return { name, count, pct: Math.round(count / total * 100), color: CAT_COLORS[i] }
  }).filter(c => c.count > 0)
})

function logout() {
  auth.logout()
  router.push('/welcome')
}
</script>

<style scoped>
.admin { display: flex; height: 100vh; background: var(--paper-2); overflow: hidden; }

/* Sidebar */
.admin-sidebar {
  width: 220px;
  background: var(--ink);
  display: flex;
  flex-direction: column;
  padding: 20px 14px 24px;
  gap: 8px;
  flex-shrink: 0;
  overflow-y: auto;
}
.admin-logo { display: flex; align-items: center; gap: 10px; padding: 4px 8px 16px; }
.admin-wordmark { font-size: 18px; font-weight: 800; letter-spacing: -0.03em; color: #fff; }
.admin-badge { font-size: 9px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--accent); }

.admin-nav { display: flex; flex-direction: column; gap: 2px; flex: 1; }
.admin-nav-item {
  display: flex; align-items: center; gap: 10px;
  padding: 10px 12px; border-radius: 10px;
  font-size: 13px; font-weight: 600; color: rgba(255,255,255,0.5);
  cursor: pointer; transition: all 120ms;
}
.admin-nav-item:hover { background: rgba(255,255,255,0.06); color: rgba(255,255,255,0.8); }
.admin-nav-item.active { background: rgba(255,255,255,0.1); color: #fff; }

.admin-user { display: flex; align-items: center; gap: 10px; padding: 12px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.1); }
.au-avatar { width: 34px; height: 34px; border-radius: 999px; background: var(--accent); color: #fff; display: flex; align-items: center; justify-content: center; font-size: 14px; font-weight: 700; flex-shrink: 0; }
.au-name { font-size: 13px; font-weight: 700; color: #fff; }
.au-role { font-size: 10px; color: rgba(255,255,255,0.4); letter-spacing: 0.08em; }
.logout-btn { margin-left: auto; background: none; border: none; cursor: pointer; color: rgba(255,255,255,0.4); display: flex; transition: color 120ms; }
.logout-btn:hover { color: var(--accent); }

/* Content */
.admin-content { flex: 1; overflow-y: auto; }
.tab-content { padding: 32px 32px 40px; display: flex; flex-direction: column; gap: 28px; }

.content-header { display: flex; align-items: baseline; justify-content: space-between; }
.content-title { font-family: var(--font-display); font-size: 30px; font-weight: 800; letter-spacing: -0.02em; text-transform: uppercase; color: var(--ink); margin: 0; }
.content-date  { font-size: 12px; color: var(--ink-3); }
.content-sub   { font-size: 13px; color: var(--ink-3); }

/* Stats grid */
.stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 14px; }
.stat-card { background: var(--surface); border-radius: 18px; padding: 18px; box-shadow: var(--shadow-xs); display: flex; flex-direction: column; gap: 6px; }
.sc-icon { width: 38px; height: 38px; border-radius: 10px; display: flex; align-items: center; justify-content: center; margin-bottom: 4px; }
.sc-icon.blue   { background: #EBF2FF; color: #3B6FD4; }
.sc-icon.orange { background: var(--warning-soft); color: var(--warning); }
.sc-icon.green  { background: var(--success-soft); color: var(--success); }
.sc-icon.red    { background: var(--accent-soft); color: var(--accent); }
.sc-val   { font-family: var(--font-mono); font-size: 32px; font-weight: 500; color: var(--ink); letter-spacing: -0.02em; }
.sc-label { font-size: 12px; color: var(--ink-3); font-weight: 600; }
.sc-change { font-size: 11px; font-weight: 600; }
.sc-change.positive { color: var(--success); }

/* Section */
.section { display: flex; flex-direction: column; gap: 12px; }
.section-title { font-size: 13px; font-weight: 700; color: var(--ink-2); letter-spacing: -0.01em; }

/* Bar chart */
.bar-chart { display: flex; flex-direction: column; gap: 10px; background: var(--surface); border-radius: 16px; padding: 16px; box-shadow: var(--shadow-xs); }
.bar-row { display: flex; align-items: center; gap: 10px; }
.bar-label { font-size: 12px; color: var(--ink-2); font-weight: 600; width: 90px; flex-shrink: 0; }
.bar-track { flex: 1; height: 8px; background: var(--paper-2); border-radius: 999px; overflow: hidden; }
.bar-fill  { height: 100%; border-radius: 999px; transition: width .6s var(--ease-out); }
.bar-val   { font-family: var(--font-mono); font-size: 12px; color: var(--ink-3); width: 24px; text-align: right; }

/* Table */
.data-table { background: var(--surface); border-radius: 16px; overflow: hidden; box-shadow: var(--shadow-xs); }
.table-head { display: grid; grid-template-columns: 2fr 1.2fr 1fr 0.8fr 0.8fr 0.8fr; padding: 10px 16px; background: var(--paper-2); gap: 8px; }
.table-head span { font-size: 10px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--ink-3); }
.table-row { display: grid; grid-template-columns: 2fr 1.2fr 1fr 0.8fr 0.8fr 0.8fr; padding: 12px 16px; border-top: 1px solid var(--line-subtle); gap: 8px; align-items: center; }
.table-row:hover { background: var(--paper); }
.td-title { font-size: 13px; font-weight: 600; color: var(--ink); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.td-meta  { font-size: 12px; color: var(--ink-3); }
.td-mono  { font-family: var(--font-mono); font-size: 12px; color: var(--ink-2); }
.td-pay   { font-family: var(--font-mono); font-size: 12px; color: var(--success); font-weight: 600; }
.table-empty { padding: 24px 16px; text-align: center; font-size: 13px; color: var(--ink-4); }

.status-pill { font-size: 10px; font-weight: 700; padding: 3px 8px; border-radius: 999px; display: inline-block; }
.status-pill.open    { background: var(--info-soft);    color: var(--info); }
.status-pill.matched { background: var(--success-soft); color: var(--success); }

.user-avatar-sm { width: 28px; height: 28px; border-radius: 999px; background: linear-gradient(135deg,#FBDCDE,#F29BA0); color: #5C1418; display: flex; align-items: center; justify-content: center; font-size: 10px; font-weight: 700; flex-shrink: 0; }

/* Mobile: stack sidebar on top */
@media (max-width: 767px) {
  .admin { flex-direction: column; }
  .admin-sidebar { width: 100%; flex-direction: row; flex-wrap: wrap; padding: 12px 16px; height: auto; }
  .admin-logo { padding-bottom: 0; }
  .admin-nav { flex-direction: row; flex: none; }
  .admin-nav-item { padding: 8px 10px; font-size: 12px; }
  .admin-user { display: none; }
  .tab-content { padding: 16px 16px 32px; }
  .table-head, .table-row { grid-template-columns: 2fr 1fr 1fr; }
  .table-head span:nth-child(n+4), .table-row span:nth-child(n+4) { display: none; }
  .stats-grid { grid-template-columns: 1fr 1fr; }
}
</style>
