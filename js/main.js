// 再利用可能なコンポーネント関数
const Components = {
  // ナビゲーションリンクを生成
  navLink: (item) => `
    <a class="text-sm font-medium hover:text-primary transition-colors" href="${item.href}">
      ${item.text}
    </a>
  `,

  // フィーチャーカードを生成
  featureCard: (feature) => `
    <div class="feature-card">
      <div class="feature-icon">
        <span class="material-symbols-outlined text-primary text-3xl">${feature.icon}</span>
      </div>
      <h3 class="text-xl font-bold mb-3 dark:text-white">${feature.title}</h3>
      <p class="text-sm text-neutral-500 leading-relaxed">${feature.description}</p>
    </div>
  `,

  // サービスカードを生成
  serviceCard: (service) => `
    <div class="service-card">
      <span class="material-symbols-outlined text-primary mb-6 text-3xl">${service.icon}</span>
      <h3 class="font-bold text-lg mb-2 dark:text-white">${service.title}</h3>
      <p class="text-sm text-neutral-500 leading-relaxed">${service.description}</p>
    </div>
  `
};

// データを読み込んでコンテンツを生成
async function loadContent() {
  try {
    const response = await fetch('./data/content.json');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('コンテンツの読み込みに失敗しました:', error);
    return null;
  }
}

// ページを初期化
async function initializePage() {
  const content = await loadContent();
  if (!content) return;

  // ナビゲーションを生成
  const navContainer = document.querySelector('nav');
  if (navContainer) {
    const navLinks = content.navigation.map(Components.navLink).join('');
    navContainer.innerHTML = navLinks + navContainer.querySelector('a[href="#booking"]').outerHTML;
  }

  // フィーチャーセクションを生成
  const featuresContainer = document.querySelector('.grid.grid-cols-1.md\\:grid-cols-3');
  if (featuresContainer) {
    featuresContainer.innerHTML = content.features.map(Components.featureCard).join('');
  }

  // サービスセクションを生成
  const servicesContainer = document.querySelector('.grid.grid-cols-1.sm\\:grid-cols-2.lg\\:grid-cols-4');
  if (servicesContainer) {
    servicesContainer.innerHTML = content.services.map(Components.serviceCard).join('');
  }
}

// DOMが読み込まれたら初期化
document.addEventListener('DOMContentLoaded', initializePage);