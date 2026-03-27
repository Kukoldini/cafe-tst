<template>
  <div class="image-placeholder">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <circle cx="12" cy="12" r="10"></circle>
      <circle cx="12" cy="12" r="4"></circle>
      <line x1="21.17" y1="8.83" x2="12" y2="18"></line>
      <line x1="3.46" y1="8.83" x2="12" y2="18"></line>
      <line x1="21.17" y1="15.17" x2="12" y2="6"></line>
      <line x1="3.46" y1="15.17" x2="12" y2="6"></line>
    </svg>
  </div>
</template>

<style lang="scss" scoped>
.image-placeholder {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4e8ec 100%);
  display: flex;
  align-items: center;
  justify-content: center;

  svg {
    width: 48px;
    height: 48px;
    color: #9ca3af;
  }
}
</style>
