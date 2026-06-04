/* ============================================
   حفلاتي - Haflati | Global JavaScript
   ============================================ */

/* ---- Header Scroll Effect ---- */
const header = document.querySelector('.header');
if (header) {
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 30);
  });
}

/* ---- Mobile Menu Toggle ---- */
const hamburger = document.querySelector('.hamburger');
const mobileNav = document.querySelector('.mobile-nav');
if (hamburger && mobileNav) {
  hamburger.addEventListener('click', () => {
    mobileNav.classList.toggle('open');
  });
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !mobileNav.contains(e.target)) {
      mobileNav.classList.remove('open');
    }
  });
}

/* ---- Scroll Reveal ---- */
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  els.forEach(el => obs.observe(el));
}

/* ---- Favorite Toggle ---- */
function initFavorites() {
  document.querySelectorAll('.vendor-fav-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      btn.classList.toggle('active');
      btn.innerHTML = btn.classList.contains('active')
        ? '<i class="fa fa-heart"></i>'
        : '<i class="fa fa-heart-o"></i>';
    });
  });
}

/* ---- Login Logic ---- */
function initLogin() {
  const loginForm = document.getElementById('loginForm');
  if (!loginForm) return;

  const users = {
    admin: { password: 'admin123', redirect: 'admin-dashboard.html', role: 'admin' },
    user: { password: 'user123', redirect: 'user-dashboard.html', role: 'user' },
    vendor: { password: 'vendor123', redirect: 'vendor-dashboard.html', role: 'vendor' },
  };

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();
    const errorMsg = document.getElementById('errorMsg');

    if (users[username] && users[username].password === password) {
      sessionStorage.setItem('haflati_user', JSON.stringify({ username, role: users[username].role }));
      errorMsg.classList.remove('show');
      // Show success briefly then redirect
      const btn = loginForm.querySelector('button[type="submit"]');
      btn.textContent = '...جاري الدخول';
      btn.disabled = true;
      setTimeout(() => { window.location.href = users[username].redirect; }, 800);
    } else {
      errorMsg.classList.add('show');
    }
  });

  // Tab switcher for demo
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const role = btn.dataset.role;
      if (role && users[role]) {
        document.getElementById('username').value = role;
        document.getElementById('password').value = users[role].password;
      }
    });
  });
}

/* ---- Wedding Planner Checklist ---- */
function initPlanner() {
  const form = document.getElementById('addTaskForm');
  const list = document.getElementById('taskList');
  const progressEl = document.getElementById('progressBar');
  const progressText = document.getElementById('progressText');
  if (!form || !list) return;

  let tasks = JSON.parse(localStorage.getItem('haflati_tasks') || '[]');
  if (!tasks.length) {
    tasks = [
      { id: 1, text: 'حجز قاعة الأعراس', done: false },
      { id: 2, text: 'التعاقد مع المصور الفوتوغرافي', done: false },
      { id: 3, text: 'اختيار فستان الزفاف', done: true },
      { id: 4, text: 'تحديد قائمة المدعوين', done: false },
      { id: 5, text: 'حجز خدمة التجميل', done: false },
      { id: 6, text: 'اختيار الديكور والتزيين', done: false },
      { id: 7, text: 'ترتيب خدمة الضيافة والطعام', done: false },
      { id: 8, text: 'حجز سيارة الزفاف', done: true },
    ];
  }

  function saveTasks() {
    localStorage.setItem('haflati_tasks', JSON.stringify(tasks));
  }

  function updateProgress() {
    const done = tasks.filter(t => t.done).length;
    const pct = tasks.length ? Math.round((done / tasks.length) * 100) : 0;
    if (progressEl) progressEl.style.width = pct + '%';
    if (progressText) progressText.textContent = `${pct}% مكتمل (${done} من ${tasks.length})`;
  }

  function renderTasks() {
    list.innerHTML = tasks.map(task => `
      <div class="checklist-item${task.done ? ' done' : ''}" data-id="${task.id}">
        <div class="checklist-checkbox" onclick="toggleTask(${task.id})">
          ${task.done ? '<i class="fa fa-check"></i>' : ''}
        </div>
        <span class="task-text">${task.text}</span>
        <button class="task-delete" onclick="deleteTask(${task.id})" title="حذف">
          <i class="fa fa-times"></i>
        </button>
      </div>
    `).join('');
    updateProgress();
  }

  window.toggleTask = (id) => {
    tasks = tasks.map(t => t.id === id ? { ...t, done: !t.done } : t);
    saveTasks(); renderTasks();
  };

  window.deleteTask = (id) => {
    tasks = tasks.filter(t => t.id !== id);
    saveTasks(); renderTasks();
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('newTask');
    const text = input.value.trim();
    if (!text) return;
    tasks.push({ id: Date.now(), text, done: false });
    saveTasks(); renderTasks();
    input.value = '';
  });

  renderTasks();
}

/* ---- Budget Calculator ---- */
function initBudget() {
  const calcBtn = document.getElementById('calcBudget');
  if (!calcBtn) return;

  calcBtn.addEventListener('click', () => {
    const fields = ['hall', 'photo', 'deco', 'salon', 'food', 'music', 'dress', 'car'];
    let total = 0;
    fields.forEach(f => {
      const val = parseFloat(document.getElementById(f)?.value) || 0;
      total += val;
    });
    const budget = parseFloat(document.getElementById('totalBudget')?.value) || 0;
    const remaining = budget - total;

    const resultEl = document.getElementById('budgetResult');
    if (resultEl) {
      document.getElementById('res-total').textContent = total.toLocaleString('ar-SA') + ' ريال';
      document.getElementById('res-budget').textContent = budget.toLocaleString('ar-SA') + ' ريال';
      document.getElementById('res-remaining').textContent = (remaining < 0 ? '-' : '') + Math.abs(remaining).toLocaleString('ar-SA') + ' ريال';
      const remEl = document.getElementById('res-remaining');
      remEl.style.color = remaining < 0 ? '#ff6b6b' : '#a8ffb8';
      resultEl.classList.add('show');
      resultEl.style.display = 'block';
    }
  });
}

/* ---- Chat System ---- */
function initChat() {
  const input = document.getElementById('chatInput');
  const sendBtn = document.getElementById('sendBtn');
  const messagesEl = document.getElementById('chatMessages');
  if (!input || !sendBtn || !messagesEl) return;

  const vendorReplies = [
    'شكراً على تواصلك معنا! سيسعدنا خدمتك.',
    'يمكنك زيارة صفحة العروض لمشاهدة باقاتنا الكاملة.',
    'نحن نقدم أفضل الأسعار في المنطقة!',
    'يمكن حجز موعد المعاينة في أي وقت يناسبك.',
    'لدينا عروض خاصة لموسم الزفاف هذا العام.',
    'هل تحتاج مزيداً من المعلومات حول الباقات؟',
    'سنتواصل معك في أقرب وقت ممكن.',
  ];

  function addMsg(text, type) {
    const now = new Date();
    const time = now.toLocaleTimeString('ar', { hour: '2-digit', minute: '2-digit' });
    const div = document.createElement('div');
    div.className = `msg ${type}`;
    div.innerHTML = `
      <div>
        <div class="msg-bubble">${text}</div>
        <div class="msg-time">${time}</div>
      </div>`;
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function send() {
    const text = input.value.trim();
    if (!text) return;
    addMsg(text, 'sent');
    input.value = '';
    setTimeout(() => {
      const reply = vendorReplies[Math.floor(Math.random() * vendorReplies.length)];
      addMsg(reply, 'received');
    }, 900 + Math.random() * 800);
  }

  sendBtn.addEventListener('click', send);
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') send(); });

  // Chat list item click
  document.querySelectorAll('.chat-item').forEach((item, i) => {
    item.addEventListener('click', () => {
      document.querySelectorAll('.chat-item').forEach(c => c.classList.remove('active'));
      item.classList.add('active');
    });
  });
}

/* ---- Booking Form ---- */
function initBooking() {
  const form = document.getElementById('bookingForm');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    form.style.display = 'none';
    const success = document.getElementById('bookingSuccess');
    if (success) { success.classList.add('show'); success.style.display = 'block'; }
  });
}

/* ---- Gallery Thumbs ---- */
function initGallery() {
  const thumbs = document.querySelectorAll('.gallery-thumb');
  const mainImg = document.querySelector('.gallery-main img');
  if (!thumbs.length || !mainImg) return;
  thumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
      const src = thumb.querySelector('img')?.src;
      if (src) mainImg.src = src;
      thumbs.forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
    });
  });
}

/* ---- Admin Actions ---- */
function initAdmin() {
  document.querySelectorAll('[data-action]').forEach(btn => {
    btn.addEventListener('click', () => {
      const action = btn.dataset.action;
      const target = btn.dataset.target;
      if (action === 'approve') {
        btn.textContent = 'تمت الموافقة ✓';
        btn.classList.remove('btn-success');
        btn.classList.add('btn-outline');
        btn.disabled = true;
        const row = btn.closest('tr');
        const badge = row?.querySelector('.badge');
        if (badge) { badge.className = 'badge badge-success'; badge.textContent = 'نشط'; }
      }
      if (action === 'reject') {
        btn.textContent = 'مرفوض ✗';
        btn.classList.remove('btn-danger');
        btn.classList.add('btn-outline');
        btn.disabled = true;
        const row = btn.closest('tr');
        const badge = row?.querySelector('.badge');
        if (badge) { badge.className = 'badge badge-danger'; badge.textContent = 'مرفوض'; }
      }
      if (action === 'delete') {
        if (confirm('هل أنت متأكد من الحذف؟')) {
          btn.closest('tr')?.remove();
        }
      }
    });
  });
}

/* ---- Vendor Dashboard ---- */
function initVendorDash() {
  const acceptBtns = document.querySelectorAll('[data-booking-action]');
  acceptBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const act = btn.dataset.bookingAction;
      const row = btn.closest('tr');
      if (!row) return;
      const badge = row.querySelector('.badge');
      if (act === 'accept') {
        if (badge) { badge.className = 'badge badge-success'; badge.textContent = 'مقبول'; }
        btn.parentElement.innerHTML = '<span class="badge badge-success">تم القبول ✓</span>';
      }
      if (act === 'reject') {
        if (badge) { badge.className = 'badge badge-danger'; badge.textContent = 'مرفوض'; }
        btn.parentElement.innerHTML = '<span class="badge badge-danger">تم الرفض ✗</span>';
      }
    });
  });
}

/* ---- Search Filter (Services & Vendors) ---- */
function initSearch() {
  const searchInput = document.querySelector('.services-search input');
  if (!searchInput) return;
  searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    document.querySelectorAll('.service-card, .vendor-card').forEach(card => {
      const text = card.textContent.toLowerCase();
      card.style.display = text.includes(q) ? '' : 'none';
    });
  });
}

/* ---- Package Tabs (Service Detail) ---- */
function initPackageTabs() {
  const tabs = document.querySelectorAll('.package-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const pkg = tab.dataset.pkg;
      const prices = { basic: '3,500', standard: '6,500', premium: '11,000' };
      const priceEl = document.querySelector('.booking-card-price .amount');
      if (priceEl && prices[pkg]) priceEl.textContent = prices[pkg] + ' ريال';
    });
  });
}

/* ---- Sidebar Toggle (Mobile Dashboard) ---- */
function initSidebar() {
  const toggle = document.getElementById('sidebarToggle');
  const sidebar = document.querySelector('.sidebar');
  if (!toggle || !sidebar) return;
  toggle.addEventListener('click', () => sidebar.classList.toggle('open'));
}

/* ---- Contact Form ---- */
function initContact() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = 'تم الإرسال ✓';
    btn.disabled = true;
    btn.classList.add('btn-success');
  });
}

/* ---- Initialize on Load ---- */
document.addEventListener('DOMContentLoaded', () => {
  initReveal();
  initFavorites();
  initLogin();
  initPlanner();
  initBudget();
  initChat();
  initBooking();
  initGallery();
  initAdmin();
  initVendorDash();
  initSearch();
  initPackageTabs();
  initSidebar();
  initContact();
});
