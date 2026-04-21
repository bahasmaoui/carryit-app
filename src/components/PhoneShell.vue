<template>
  <div class="phone-shell">
    <!-- status bar -->
    <div class="phone-status">
      <span>9:41</span>
      <div style="position:absolute;left:50%;top:10px;transform:translateX(-50%);width:100px;height:28px;background:#0E1A12;border-radius:999px;"/>
      <div class="phone-status-icons">
        <svg width="16" height="11" viewBox="0 0 16 11" fill="currentColor">
          <rect x="0" y="7" width="2.5" height="4" rx="0.5"/>
          <rect x="3.5" y="5" width="2.5" height="6" rx="0.5"/>
          <rect x="7" y="3" width="2.5" height="8" rx="0.5"/>
          <rect x="10.5" y="1" width="2.5" height="10" rx="0.5"/>
        </svg>
        <svg width="15" height="11" viewBox="0 0 15 11" fill="currentColor">
          <path d="M7.5 2.5a6 6 0 0 1 4.24 1.76l1.06-1.06A7.5 7.5 0 0 0 7.5 1a7.5 7.5 0 0 0-5.3 2.2l1.06 1.06A6 6 0 0 1 7.5 2.5zm0 3a3 3 0 0 1 2.12.88l1.06-1.06a4.5 4.5 0 0 0-6.36 0l1.06 1.06A3 3 0 0 1 7.5 5.5zM7.5 8a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z"/>
        </svg>
        <div style="width:24px;height:11px;border:1px solid currentColor;border-radius:3px;padding:1px;opacity:0.5">
          <div style="height:100%;width:70%;background:currentColor;border-radius:1px"/>
        </div>
      </div>
    </div>

    <!-- screen content -->
    <div class="phone-content">
      <slot/>
    </div>

    <!-- home indicator -->
    <div class="phone-home-indicator"/>
  </div>
</template>

<style scoped>
.phone-shell {
  width: 390px;
  height: 844px;
  background: var(--paper);
  border-radius: 48px;
  overflow: hidden;
  position: relative;
  box-shadow: 0 0 0 12px #0E1A12, 0 40px 80px rgba(14,26,18,0.3), 0 12px 24px rgba(14,26,18,0.15);
  font-family: var(--font-sans);
  color: var(--ink);
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
}
.phone-status {
  height: 54px;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  padding: 0 32px 8px;
  font-size: 14px;
  font-weight: 600;
  flex-shrink: 0;
  position: relative;
}
.phone-status-icons {
  display: flex;
  gap: 6px;
  align-items: center;
}
.phone-content {
  flex: 1;
  overflow: hidden;
  position: relative;
  display: flex;
  flex-direction: column;
}
.phone-home-indicator {
  position: absolute;
  bottom: 8px;
  left: 50%;
  transform: translateX(-50%);
  width: 134px;
  height: 5px;
  border-radius: 999px;
  background: #0E1A12;
  opacity: 0.9;
  z-index: 100;
}
</style>
