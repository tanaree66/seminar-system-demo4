// ==================== 1. ค่าคงที่และฐานข้อมูลจำลอง ====================
const STORAGE_KEY = 'math_seminar_system_v3';
const SESSION_KEY = 'math_seminar_active_user_id';
const UNIVERSITY_DOMAIN = '@nu.ac.th';
const EXAM_DURATION_MINUTES = 45; // ระยะเวลาสอบ 1 คิว (นาที)

const defaultState = {
  maxQuota: 3,
  rubricWeights: { math: 50, pres: 30, qa: 20 },
  revealScoresToStudents: false,
  users: [
    {
      id: 'stu_1',
      role: 'student',
      name: 'นายธนากร คณิตศาสตร์',
      code: '65010123',
      email: 'thanakorn.k65@nu.ac.th',
      password: '1234',
      phone: '081-234-5678',
      avatar: 'https://ui-avatars.com/api/?name=Thanakorn&background=f97316&color=fff&size=128'
    },
    {
      id: 'stu_2',
      role: 'student',
      name: 'นางสาวสุภาพร สถิติเด่น',
      code: '65010456',
      email: 'supaporn.m65@nu.ac.th',
      password: '1234',
      phone: '089-876-5432',
      avatar: 'https://ui-avatars.com/api/?name=Supaporn&background=fb923c&color=fff&size=128'
    },
    {
      id: 'adv_1',
      role: 'advisor',
      name: 'รศ.ดร.สมชาย ใจดี',
      code: 'รองศาสตราจารย์',
      email: 'somchai.j@nu.ac.th',
      password: '1234',
      phone: '055-963-001',
      expertise: 'ทฤษฎีกราฟ (Graph Theory), การหาค่าเหมาะที่สุด (Optimization), คณิตศาสตร์เชิงการจัด',
      avatar: 'https://ui-avatars.com/api/?name=Somchai&background=334155&color=fff&size=128'
    },
    {
      id: 'adv_2',
      role: 'advisor',
      name: 'ผศ.ดร.วิภาดา รักเรียน',
      code: 'ผู้ช่วยศาสตราจารย์',
      email: 'wipada.r@nu.ac.th',
      password: '1234',
      phone: '055-963-002',
      expertise: 'การวิเคราะห์เชิงตัวเลข (Numerical Analysis), สมการเชิงอนุพันธ์, แบบจำลองทางคณิตศาสตร์',
      avatar: 'https://ui-avatars.com/api/?name=Wipada&background=334155&color=fff&size=128'
    },
    {
      id: 'admin_1',
      role: 'admin',
      name: 'อ.ดร.กิตติพงษ์ ประจำวิชา',
      code: 'อาจารย์ผู้รับผิดชอบรายวิชา',
      email: 'kittipong.a@nu.ac.th',
      password: '1234',
      phone: '055-963-009',
      expertise: 'พีชคณิตนามธรรม (Abstract Algebra)',
      avatar: 'https://ui-avatars.com/api/?name=Admin&background=ea580c&color=fff&size=128'
    }
  ],
  advisorRequests: [
    {
      id: 'req_1',
      studentId: 'stu_1',
      advisorId: 'adv_1',
      note: 'สนใจทำสัมมนาเกี่ยวกับ Graph Coloring และการประยุกต์จัดตารางสอบครับ',
      status: 'approved'
    },
    {
      id: 'req_2',
      studentId: 'stu_2',
      advisorId: 'adv_2',
      note: 'สนใจศึกษาแบบจำลองเชิงตัวเลขสำหรับสมการเชิงอนุพันธ์ย่อยค่ะ',
      status: 'pending'
    }
  ],
  topics: [
    {
      studentId: 'stu_1',
      topicTh: 'การระบายสีกราฟและการประยุกต์ใช้ในการจัดตารางสอบ',
      topicEn: 'Graph Coloring and Its Applications in Exam Timetabling',
      abstract: 'ศึกษาอัลกอริทึมการระบายสีจุดยอดของกราฟเพื่อลดความซ้ำซ้อนของตารางสอบในภาควิชา',
      steps: [
        { name: '1. มีอาจารย์ที่ปรึกษาแล้ว', status: 'ผ่าน', link: 'ยืนยันในระบบแล้ว', comment: 'ยินดีต้อนรับสู่กลุ่มสัมมนา' },
        { name: '2. ส่งหัวข้อวิจัยและบทคัดย่อ', status: 'รอตรวจ', link: 'https://drive.google.com/file/d/proposal-stu1', comment: '' },
        { name: '3. เริ่มต้นทำสไลด์นำเสนอ', status: 'ยังไม่ส่ง', link: '', comment: '' },
        { name: '4. ส่งเล่มรายงานฉบับสมบูรณ์', status: 'ยังไม่ส่ง', link: '', comment: '' }
      ]
    },
    {
      studentId: 'stu_2',
      topicTh: 'ระเบียบวิธีผลต่างสืบเนื่องสำหรับสมการการนำความร้อน',
      topicEn: 'Finite Difference Methods for the Heat Equation',
      abstract: 'วิเคราะห์เสถียรภาพและความลู่เข้าของผลเฉลยเชิงตัวเลขสำหรับสมการการนำความร้อนหนึ่งมิติ',
      steps: [
        { name: '1. มีอาจารย์ที่ปรึกษาแล้ว', status: 'ยังไม่ส่ง', link: '', comment: '' },
        { name: '2. ส่งหัวข้อวิจัยและบทคัดย่อ', status: 'ยังไม่ส่ง', link: '', comment: '' },
        { name: '3. เริ่มต้นทำสไลด์นำเสนอ', status: 'ยังไม่ส่ง', link: '', comment: '' },
        { name: '4. ส่งเล่มรายงานฉบับสมบูรณ์', status: 'ยังไม่ส่ง', link: '', comment: '' }
      ]
    }
  ],
  meetings: [
    {
      id: 'mt_1',
      studentId: 'stu_1',
      advisorId: 'adv_1',
      date: '2026-12-08',
      summary: 'ทบทวนนิยามพื้นฐานของ Chromatic Number และเลือกเปเปอร์หลัก 2 เรื่อง',
      nextTask: 'สรุปทฤษฎีบทหลักจากเปเปอร์ที่ 1 และร่างบทคัดย่อส่งสัปดาห์หน้า',
      acknowledged: true
    }
  ],
  exams: [
    {
      studentId: 'stu_1',
      advisorId: 'adv_1',
      committeeId: 'adv_2',
      dateTime: '2026-12-20T09:30',
      room: 'ห้อง SC1-204',
      scores: {}
    }
  ],
  notifications: [
    { id: 'nt_1', userId: 'adv_2', text: 'นิสิต นางสาวสุภาพร สถิติเด่น ส่งคำขอเลือกท่านเป็นอาจารย์ที่ปรึกษา', read: false },
    { id: 'nt_2', userId: 'adv_2', text: 'นิสิต นายธนากร คณิตศาสตร์ เลือกท่านเป็นกรรมการสอบวันที่ 20 ธ.ค. 2569 เวลา 09:30 น.', read: false }
  ],
  documents: [
    { id: 'd1', title: 'แบบฟอร์มขออนุมัติหัวข้อสัมมนา (ส.01)', category: 'แบบฟอร์มคำร้อง', url: 'form-s01.pdf', updatedAt: '2026-11-15' },
    { id: 'd2', title: 'เทมเพลตรายงานสัมมนา ภาควิชาคณิตศาสตร์ (LaTeX)', category: 'เทมเพลต LaTeX / Word', url: 'math-seminar-latex.zip', updatedAt: '2026-11-20' },
    { id: 'd3', title: 'เกณฑ์การให้คะแนนสอบสัมมนา', category: 'เกณฑ์การให้คะแนน', url: 'rubric-2569.pdf', updatedAt: '2026-12-01' }
  ],
  announcements: [
    { id: 'n1', title: 'กำหนดการส่งหัวข้อสัมมนาและบทคัดย่อ ภาคเรียนที่ 2', content: 'ให้นิสิตทุกคนยืนยันอาจารย์ที่ปรึกษาและกรอกชื่อหัวข้อภาษาไทย-อังกฤษ ภายในวันที่ 15 ธันวาคม 2569', pinned: true, date: '2026-12-01' },
    { id: 'n2', title: 'เปิดให้ดาวน์โหลดเทมเพลต LaTeX เวอร์ชันใหม่แล้ว', content: 'สามารถดาวน์โหลดได้ในเมนูเอกสารกลาง', pinned: false, date: '2026-12-05' }
  ],
  timeline: [
    { id: 't1', title: 'วันสุดท้ายของการเลือกอาจารย์ที่ปรึกษา', date: '2026-12-12' },
    { id: 't2', title: 'ส่งหัวข้อสัมมนาและบทคัดย่อ', date: '2026-12-15' },
    { id: 't3', title: 'ช่วงสอบนำเสนอสัมมนาปลายภาค', date: '2026-12-20' }
  ]
};

let state = loadState();
let currentUser = null;
let selectedStepIndex = 1;
let uploadedDocTempName = '';

// ==================== 2. ฟังก์ชันช่วยเหลือ (Helpers: XSS, Date, Toast) ====================
function escapeHTML(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatThaiDate(dateStr) {
  if (!dateStr) return '-';
  const months = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
  const [y, m, d] = dateStr.split('T')[0].split('-').map(Number);
  return `${d} ${months[m - 1]} ${y + 543}`;
}

function formatThaiDateTime(dtStr) {
  if (!dtStr) return '-';
  const [datePart, timePart] = dtStr.split('T');
  return `${formatThaiDate(datePart)} เวลา ${timePart} น.`;
}

function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast-item ${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.3s';
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  const parsed = saved ? JSON.parse(saved) : JSON.parse(JSON.stringify(defaultState));
  if (!parsed.meetings) parsed.meetings = [];
  return parsed;
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    showToast('พื้นที่จัดเก็บข้อมูลในเบราว์เซอร์เต็ม กรุณาลดขนาดไฟล์รูปภาพ', 'error');
  }
}

function resetDemoData() {
  if (confirm('ต้องการรีเซ็ตข้อมูลทั้งหมดกลับเป็นค่าเริ่มต้นใช่หรือไม่?')) {
    localStorage.removeItem(STORAGE_KEY);
    sessionStorage.removeItem(SESSION_KEY);
    state = JSON.parse(JSON.stringify(defaultState));
    showToast('รีเซ็ตข้อมูลเรียบร้อยแล้ว', 'success');
  }
}

function pushNotification(userId, text) {
  state.notifications.unshift({
    id: 'nt_' + Date.now() + Math.random().toString(16).slice(2, 6),
    userId,
    text,
    read: false
  });
}

// กู้คืน Session อัตโนมัติเมื่อรีเฟรชหน้าเว็บ (F5)
window.addEventListener('DOMContentLoaded', () => {
  const savedUserId = sessionStorage.getItem(SESSION_KEY);
  if (savedUserId) {
    const found = state.users.find(u => u.id === savedUserId);
    if (found) loginSuccess(found, false);
  }
});

// ปิด Dropdown แจ้งเตือนเมื่อคลิกนอกพื้นที่
document.addEventListener('click', (e) => {
  const wrapper = document.getElementById('notifWrapper');
  const dropdown = document.getElementById('notifDropdown');
  if (wrapper && dropdown && !wrapper.contains(e.target)) {
    dropdown.classList.add('hidden');
  }
});

// ==================== 3. ระบบ AUTHENTICATION ====================
function isValidUniversityEmail(email) {
  return email.toLowerCase().trim().endsWith(UNIVERSITY_DOMAIN);
}

function toggleAuthMode(mode) {
  const isLogin = mode === 'login';
  document.getElementById('loginForm').classList.toggle('hidden', !isLogin);
  document.getElementById('registerForm').classList.toggle('hidden', isLogin);
  document.getElementById('btnShowLogin').classList.toggle('active', isLogin);
  document.getElementById('btnShowRegister').classList.toggle('active', !isLogin);
  document.getElementById('loginError').classList.add('hidden');
  document.getElementById('regError').classList.add('hidden');
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value.trim().toLowerCase();
  const password = document.getElementById('loginPassword').value;
  const errBox = document.getElementById('loginError');

  if (!isValidUniversityEmail(email)) {
    errBox.textContent = `กรุณาใช้อีเมลมหาวิทยาลัย (${UNIVERSITY_DOMAIN}) ในการเข้าสู่ระบบเท่านั้น`;
    errBox.classList.remove('hidden');
    return;
  }

  const found = state.users.find(u => u.email.toLowerCase() === email && u.password === password);
  if (!found) {
    errBox.textContent = 'อีเมลหรือรหัสผ่านไม่ถูกต้อง';
    errBox.classList.remove('hidden');
    return;
  }

  errBox.classList.add('hidden');
  loginSuccess(found, true);
}

function handleRegister(e) {
  e.preventDefault();
  const name = document.getElementById('regName').value.trim();
  const code = document.getElementById('regCode').value.trim();
  const email = document.getElementById('regEmail').value.trim().toLowerCase();
  const password = document.getElementById('regPassword').value;
  const errBox = document.getElementById('regError');

  if (!isValidUniversityEmail(email)) {
    errBox.textContent = `ไม่อนุญาตให้ใช้อีเมลภายนอก กรุณาใช้อีเมล ${UNIVERSITY_DOMAIN} เท่านั้น`;
    errBox.classList.remove('hidden');
    return;
  }

  if (state.users.some(u => u.email.toLowerCase() === email)) {
    errBox.textContent = 'อีเมลนี้ถูกลงทะเบียนในระบบแล้ว';
    errBox.classList.remove('hidden');
    return;
  }

  const newUser = {
    id: 'stu_' + Date.now(),
    role: 'student',
    name,
    code,
    email,
    password,
    phone: '-',
    avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=f97316&color=fff&size=128`
  };

  state.users.push(newUser);
  state.topics.push({
    studentId: newUser.id,
    topicTh: '',
    topicEn: '',
    abstract: '',
    steps: [
      { name: '1. มีอาจารย์ที่ปรึกษาแล้ว', status: 'ยังไม่ส่ง', link: '', comment: '' },
      { name: '2. ส่งหัวข้อวิจัยและบทคัดย่อ', status: 'ยังไม่ส่ง', link: '', comment: '' },
      { name: '3. เริ่มต้นทำสไลด์นำเสนอ', status: 'ยังไม่ส่ง', link: '', comment: '' },
      { name: '4. ส่งเล่มรายงานฉบับสมบูรณ์', status: 'ยังไม่ส่ง', link: '', comment: '' }
    ]
  });

  saveState();
  loginSuccess(newUser, true);
}

function quickLogin(email) {
  const user = state.users.find(u => u.email === email);
  if (user) loginSuccess(user, true);
}

function loginSuccess(user, notify = true) {
  currentUser = user;
  sessionStorage.setItem(SESSION_KEY, user.id);
  document.getElementById('authScreen').classList.add('hidden');
  document.getElementById('appScreen').classList.remove('hidden');
  renderAll();
  if (notify) showToast(`ยินดีต้อนรับ ${user.name}`, 'success');
}

function handleLogout() {
  currentUser = null;
  sessionStorage.removeItem(SESSION_KEY);
  document.getElementById('appScreen').classList.add('hidden');
  document.getElementById('authScreen').classList.remove('hidden');
  document.getElementById('notifDropdown').classList.add('hidden');
}

// ==================== 4. การนำทาง Sidebar, การแจ้งเตือน และแถบสรุปผล ====================
document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.tab).classList.add('active');
    document.getElementById('currentPageTitle').textContent = btn.textContent.trim();
  });
});

function toggleNotifDropdown(e) {
  if (e) e.stopPropagation();
  document.getElementById('notifDropdown').classList.toggle('hidden');
}

function renderNotifications() {
  const myNotifs = state.notifications.filter(n => n.userId === currentUser.id);
  const unread = myNotifs.filter(n => !n.read).length;
  const badge = document.getElementById('notifUnreadCount');

  if (unread > 0) {
    badge.textContent = unread;
    badge.classList.remove('hidden');
  } else {
    badge.classList.add('hidden');
  }

  const list = document.getElementById('notifList');
  if (myNotifs.length === 0) {
    list.innerHTML = '<div class="notif-item subtitle">ไม่มีการแจ้งเตือนใหม่</div>';
  } else {
    list.innerHTML = myNotifs.map(n => `
      <div class="notif-item ${n.read ? '' : 'unread'}">${escapeHTML(n.text)}</div>
    `).join('');
  }
}

function markAllNotifsRead() {
  state.notifications.forEach(n => {
    if (n.userId === currentUser.id) n.read = true;
  });
  saveState();
  renderNotifications();
}

function renderTopStats() {
  const bar = document.getElementById('topStatsBar');
  const advisors = getUsersByRole('advisor');
  const students = getUsersByRole('student');

  if (currentUser.role === 'student') {
    const req = state.advisorRequests.find(r => r.studentId === currentUser.id);
    const topic = state.topics.find(t => t.studentId === currentUser.id);
    const exam = state.exams.find(e => e.studentId === currentUser.id);
    const passedSteps = topic ? topic.steps.filter(s => s.status === 'ผ่าน').length : 0;

    bar.innerHTML = `
      <div class="stat-card">
        <div class="stat-label">อาจารย์ที่ปรึกษา</div>
        <div class="stat-value">${req && req.status === 'approved' ? escapeHTML(getUserById(req.advisorId).name) : (req ? 'รอการตอบรับ' : 'ยังไม่เลือก')}</div>
      </div>
      <div class="stat-card gray-accent">
        <div class="stat-label">ความคืบหน้างาน</div>
        <div class="stat-value">ผ่านแล้ว ${passedSteps} / 4 ขั้น</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">กำหนดวันสอบสัมมนา</div>
        <div class="stat-value">${exam ? formatThaiDateTime(exam.dateTime) : 'ยังไม่นัดสอบ'}</div>
      </div>
      <div class="stat-card gray-accent">
        <div class="stat-label">บันทึกเข้าพบที่ปรึกษา</div>
        <div class="stat-value">${state.meetings.filter(m => m.studentId === currentUser.id).length} ครั้ง</div>
      </div>
    `;
  } else if (currentUser.role === 'advisor') {
    const myStudents = state.advisorRequests.filter(r => r.advisorId === currentUser.id && r.status === 'approved').length;
    const pendingReqs = state.advisorRequests.filter(r => r.advisorId === currentUser.id && r.status === 'pending').length;
    const myExams = state.exams.filter(e => e.advisorId === currentUser.id || e.committeeId === currentUser.id).length;

    bar.innerHTML = `
      <div class="stat-card">
        <div class="stat-label">นิสิตในความดูแล</div>
        <div class="stat-value">${myStudents} / ${state.maxQuota} คน</div>
      </div>
      <div class="stat-card gray-accent">
        <div class="stat-label">คำขอที่ปรึกษารออนุมัติ</div>
        <div class="stat-value">${pendingReqs} คำขอ</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">คิวคุมสอบและประเมิน</div>
        <div class="stat-value">${myExams} รายการ</div>
      </div>
      <div class="stat-card gray-accent">
        <div class="stat-label">ประกาศล่าสุด</div>
        <div class="stat-value">${state.announcements.length} ประกาศ</div>
      </div>
    `;
  } else {
    const approvedCount = state.advisorRequests.filter(r => r.status === 'approved').length;
    bar.innerHTML = `
      <div class="stat-card">
        <div class="stat-label">นิสิตลงทะเบียนทั้งหมด</div>
        <div class="stat-value">${students.length} คน</div>
      </div>
      <div class="stat-card gray-accent">
        <div class="stat-label">นิสิตที่มีที่ปรึกษาแล้ว</div>
        <div class="stat-value">${approvedCount} / ${students.length} คน</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">อาจารย์ในภาควิชา</div>
        <div class="stat-value">${advisors.length} ท่าน</div>
      </div>
      <div class="stat-card gray-accent">
        <div class="stat-label">นัดสอบในระบบแล้ว</div>
        <div class="stat-value">${state.exams.length} คิว</div>
      </div>
    `;
  }
}

function renderAll() {
  if (!currentUser) return;
  currentUser = state.users.find(u => u.id === currentUser.id);
  const roleLabel = { student: 'นิสิต', advisor: 'อาจารย์', admin: 'แอดมิน' }[currentUser.role];
  document.getElementById('currentUserBadge').textContent = `${roleLabel}: ${currentUser.name}`;

  renderTopStats();
  renderNotifications();
  renderAdvisorsTab();
  renderProgressTab();
  renderExamTab();
  renderDocsTab();
  renderProfileTab();
  renderNewsTab();
}

// ==================== 5. โมดูล 1: เลือกอาจารย์ที่ปรึกษา ====================
function getUsersByRole(role) {
  return state.users.filter(u => u.role === role);
}

function getUserById(id) {
  return state.users.find(u => u.id === id);
}

function getAdvisorApprovedCount(advisorId) {
  return state.advisorRequests.filter(r => r.advisorId === advisorId && r.status === 'approved').length;
}

function renderAdvisorsTab() {
  const advisors = getUsersByRole('advisor');
  const students = getUsersByRole('student');

  // แอดมิน
  const adminBox = document.getElementById('adminAdvisorControl');
  if (currentUser.role === 'admin') {
    adminBox.classList.remove('hidden');
    document.getElementById('adminMaxQuota').value = state.maxQuota;
    document.getElementById('adminAssignStudent').innerHTML = students.map(s => `<option value="${s.id}">${escapeHTML(s.name)} (${escapeHTML(s.code)})</option>`).join('');
    document.getElementById('adminAssignAdvisor').innerHTML = advisors.map(a => `<option value="${a.id}">${escapeHTML(a.name)}</option>`).join('');
  } else {
    adminBox.classList.add('hidden');
  }

  // นิสิต: สถานะคำขอ
  const stuStatusBox = document.getElementById('studentAdvisorStatus');
  if (currentUser.role === 'student') {
    stuStatusBox.classList.remove('hidden');
    const myReq = state.advisorRequests.find(r => r.studentId === currentUser.id);
    if (!myReq) {
      stuStatusBox.innerHTML = `<strong>สถานะปัจจุบัน:</strong> ยังไม่ได้เลือกอาจารย์ที่ปรึกษา กรุณากดส่งคำขอให้อาจารย์ด้านล่าง`;
    } else {
      const adv = getUserById(myReq.advisorId);
      const badgeMap = {
        pending: '<span class="status-badge status-pending">รอการตอบรับ</span>',
        approved: '<span class="status-badge status-approved">อนุมัติแล้ว</span>',
        rejected: '<span class="status-badge status-rejected">ปฏิเสธ - กรุณาเลือกใหม่</span>'
      };
      stuStatusBox.innerHTML = `
        <div class="flex-between">
          <div>
            <strong>อาจารย์ที่เลือก:</strong> ${escapeHTML(adv.name)} &nbsp; ${badgeMap[myReq.status]}
            <div class="subtitle mt-10">ข้อความที่ส่ง: "${escapeHTML(myReq.note)}"</div>
          </div>
          ${myReq.status === 'rejected' ? `<button class="btn-outline btn-sm" onclick="cancelRequest('${myReq.id}')">ล้างสถานะเพื่อเลือกใหม่</button>` : ''}
        </div>
      `;
    }
  } else {
    stuStatusBox.classList.add('hidden');
  }

  // อาจารย์: คำขอที่เข้ามา
  const advReqBox = document.getElementById('advisorRequestsBox');
  if (currentUser.role === 'advisor') {
    advReqBox.classList.remove('hidden');
    const reqs = state.advisorRequests.filter(r => r.advisorId === currentUser.id);
    const listEl = document.getElementById('advisorRequestsList');
    if (reqs.length === 0) {
      listEl.innerHTML = '<p class="subtitle">ยังไม่มีคำขอจากนิสิตในขณะนี้</p>';
    } else {
      listEl.innerHTML = reqs.map(r => {
        const stu = getUserById(r.studentId);
        return `
          <div class="flex-between" style="padding:12px 0; border-bottom:1px solid var(--border-gray);">
            <div>
              <strong>${escapeHTML(stu.name)} (${escapeHTML(stu.code)})</strong>
              <p class="subtitle">หัวข้อ/แนะนำตัว: ${escapeHTML(r.note)}</p>
            </div>
            <div>
              ${r.status === 'pending' ? `
                <button class="btn-success btn-sm" onclick="respondRequest('${r.id}', 'approved')">อนุมัติ</button>
                <button class="btn-danger btn-sm" onclick="respondRequest('${r.id}', 'rejected')">ปฏิเสธ</button>
              ` : `<span class="status-badge ${r.status === 'approved' ? 'status-approved' : 'status-rejected'}">${r.status === 'approved' ? 'อนุมัติแล้ว' : 'ปฏิเสธแล้ว'}</span>`}
            </div>
          </div>
        `;
      }).join('');
    }
  } else {
    advReqBox.classList.add('hidden');
  }

  // ค้นหาและกรองการ์ดรายชื่ออาจารย์
  const searchKw = (document.getElementById('advisorSearchInput')?.value || '').toLowerCase();
  const availOnly = document.getElementById('advisorAvailableOnly')?.checked || false;

  const filteredAdvisors = advisors.filter(adv => {
    const used = getAdvisorApprovedCount(adv.id);
    const free = Math.max(0, state.maxQuota - used);
    const matchText = adv.name.toLowerCase().includes(searchKw) || (adv.expertise || '').toLowerCase().includes(searchKw);
    const matchQuota = !availOnly || free > 0;
    return matchText && matchQuota;
  });

  const myActiveReq = currentUser.role === 'student'
    ? state.advisorRequests.find(r => r.studentId === currentUser.id && r.status !== 'rejected')
    : null;

  document.getElementById('advisorGrid').innerHTML = filteredAdvisors.length === 0
    ? '<p class="subtitle">ไม่พบรายชื่ออาจารย์ที่ตรงกับเงื่อนไขการค้นหา</p>'
    : filteredAdvisors.map(adv => {
        const used = getAdvisorApprovedCount(adv.id);
        const free = Math.max(0, state.maxQuota - used);
        const isFull = free === 0;

        let actionBtn = '';
        if (currentUser.role === 'student') {
          if (myActiveReq) {
            actionBtn = `<button class="btn-outline w-100" disabled>${myActiveReq.advisorId === adv.id ? 'ส่งคำขอแล้ว' : 'มีรายการคำขออยู่แล้ว'}</button>`;
          } else if (isFull) {
            actionBtn = `<button class="btn-outline w-100" disabled>โควตาเต็ม</button>`;
          } else {
            actionBtn = `<button class="btn-primary w-100" onclick="openRequestAdvisorModal('${adv.id}')">ส่งคำขอเลือกที่ปรึกษา</button>`;
          }
        }

        return `
          <div class="advisor-card">
            <div>
              <div class="flex-between mb-10">
                <span class="quota-pill ${isFull ? 'quota-full' : 'quota-ok'}">ว่าง ${free}/${state.maxQuota} คน</span>
                <small class="subtitle">${escapeHTML(adv.code)}</small>
              </div>
              <h4>${escapeHTML(adv.name)}</h4>
              <p class="subtitle mt-10"><strong>ความเชี่ยวชาญ:</strong> ${escapeHTML(adv.expertise)}</p>
              <p class="subtitle mt-10">อีเมล: ${escapeHTML(adv.email)}</p>
            </div>
            <div class="mt-20">${actionBtn}</div>
          </div>
        `;
      }).join('');
}

function openRequestAdvisorModal(advisorId) {
  const adv = getUserById(advisorId);
  openModal(`ส่งคำขอที่ปรึกษา: ${adv.name}`, `
    <div class="form-group">
      <label>หัวข้อที่สนใจเบื้องต้น หรือ ข้อความแนะนำตัวสั้นๆ</label>
      <textarea id="reqNoteInput" rows="3" placeholder="เช่น สนใจศึกษาด้านทฤษฎีกราฟ เคยเรียนวิชา..."></textarea>
    </div>
    <button class="btn-primary" onclick="submitAdvisorRequest('${advisorId}')">ยืนยันส่งคำขอ</button>
  `);
}

function submitAdvisorRequest(advisorId) {
  const note = document.getElementById('reqNoteInput').value.trim() || 'ขอความอนุเคราะห์เป็นที่ปรึกษาสัมมนาครับ/ค่ะ';
  state.advisorRequests = state.advisorRequests.filter(r => r.studentId !== currentUser.id);
  state.advisorRequests.push({
    id: 'req_' + Date.now(),
    studentId: currentUser.id,
    advisorId,
    note,
    status: 'pending'
  });
  pushNotification(advisorId, `นิสิต ${currentUser.name} ส่งคำขอเลือกท่านเป็นอาจารย์ที่ปรึกษา`);
  saveState();
  closeModal();
  renderAll();
  showToast('ส่งคำขอเลือกอาจารย์ที่ปรึกษาเรียบร้อยแล้ว', 'success');
}

function cancelRequest(reqId) {
  state.advisorRequests = state.advisorRequests.filter(r => r.id !== reqId);
  saveState();
  renderAll();
}

function respondRequest(reqId, decision) {
  const req = state.advisorRequests.find(r => r.id === reqId);
  if (!req) return;
  if (decision === 'approved') {
    const used = getAdvisorApprovedCount(req.advisorId);
    if (used >= state.maxQuota) {
      showToast('ไม่สามารถอนุมัติได้ เนื่องจากโควตาของท่านเต็มแล้ว', 'error');
      return;
    }
    const topic = state.topics.find(t => t.studentId === req.studentId);
    if (topic) topic.steps[0].status = 'ผ่าน';
    pushNotification(req.studentId, `อาจารย์ ${currentUser.name} อนุมัติคำขอเป็นที่ปรึกษาของคุณแล้ว`);
  } else {
    pushNotification(req.studentId, `คำขอที่ปรึกษาของคุณถูกปฏิเสธ กรุณาเลือกอาจารย์ท่านใหม่`);
  }
  req.status = decision;
  saveState();
  renderAll();
  showToast(decision === 'approved' ? 'อนุมัติคำขอเรียบร้อยแล้ว' : 'ปฏิเสธคำขอแล้ว', 'success');
}

function updateGlobalQuota() {
  const val = parseInt(document.getElementById('adminMaxQuota').value, 10);
  if (val > 0) {
    state.maxQuota = val;
    saveState();
    renderAll();
    showToast('อัปเดตโควตาสูงสุดเรียบร้อยแล้ว', 'success');
  }
}

function adminForceAssign() {
  const stuId = document.getElementById('adminAssignStudent').value;
  const advId = document.getElementById('adminAssignAdvisor').value;
  state.advisorRequests = state.advisorRequests.filter(r => r.studentId !== stuId);
  state.advisorRequests.push({
    id: 'req_' + Date.now(),
    studentId: stuId,
    advisorId: advId,
    note: '[จับคู่โดยอาจารย์ประจำวิชา]',
    status: 'approved'
  });
  const topic = state.topics.find(t => t.studentId === stuId);
  if (topic) topic.steps[0].status = 'ผ่าน';
  pushNotification(stuId, `แอดมินได้จับคู่อาจารย์ที่ปรึกษา (${getUserById(advId).name}) ให้คุณแล้ว`);
  saveState();
  renderAll();
  showToast('จับคู่อาจารย์ที่ปรึกษาให้นิสิตเรียบร้อยแล้ว', 'success');
}

// ==================== 6. โมดูล 2: หัวข้อ ความคืบหน้า และบันทึกเข้าพบ ====================
function renderProgressTab() {
  document.getElementById('studentProgressView').classList.toggle('hidden', currentUser.role !== 'student');
  document.getElementById('advisorProgressView').classList.toggle('hidden', currentUser.role !== 'advisor');
  document.getElementById('adminProgressView').classList.toggle('hidden', currentUser.role !== 'admin');

  if (currentUser.role === 'student') {
    const topic = state.topics.find(t => t.studentId === currentUser.id);
    document.getElementById('topicTh').value = topic.topicTh;
    document.getElementById('topicEn').value = topic.topicEn;
    document.getElementById('topicAbstract').value = topic.abstract;

    document.getElementById('progressStepper').innerHTML = topic.steps.map((s, idx) => `
      <div class="step-item ${s.status === 'ผ่าน' ? 'done' : ''} ${selectedStepIndex === idx ? 'current' : ''}" onclick="selectStep(${idx})">
        <div>${escapeHTML(s.name)}</div>
        <small>[${escapeHTML(s.status)}]</small>
      </div>
    `).join('');

    const activeStep = topic.steps[selectedStepIndex];
    document.getElementById('progressStepForm').innerHTML = `
      <h4>${escapeHTML(activeStep.name)} — สถานะ: <span class="status-badge ${activeStep.status === 'ผ่าน' ? 'status-approved' : 'status-pending'}">${escapeHTML(activeStep.status)}</span></h4>
      <div class="grid-2 mt-10">
        <div class="form-group">
          <label>วางลิงก์งาน (Google Drive / OneDrive)</label>
          <input type="text" id="stepLinkInput" value="${escapeHTML(activeStep.link)}" placeholder="https://drive.google.com/..." />
        </div>
        <div class="form-group">
          <label>หรือเลือกไฟล์ PDF จากเครื่อง</label>
          <input type="file" accept=".pdf" onchange="handleStepPdfSelect(event)" />
        </div>
      </div>
      <button class="btn-primary btn-sm" onclick="submitStepWork(${selectedStepIndex})">ส่งงานให้อาจารย์พิจารณา</button>
      <div class="mt-10" style="background:#fff; padding:10px; border-radius:6px; border:1px solid var(--border-gray);">
        <strong>คอมเมนต์จากอาจารย์ที่ปรึกษา:</strong> ${escapeHTML(activeStep.comment) || 'ยังไม่มีข้อเสนอแนะ'}
      </div>
    `;

    // ตารางบันทึกการเข้าพบของนิสิต
    const myMeetings = state.meetings.filter(m => m.studentId === currentUser.id);
    document.getElementById('studentMeetingsTable').innerHTML = `
      <thead>
        <tr>
          <th>วันที่เข้าพบ</th>
          <th>สรุปสิ่งที่ดำเนินการ / ความคืบหน้า</th>
          <th>เป้าหมายครั้งถัดไป</th>
          <th>สถานะอาจารย์</th>
        </tr>
      </thead>
      <tbody>
        ${myMeetings.length === 0 ? '<tr><td colspan="4" class="subtitle">ยังไม่มีบันทึกการเข้าพบอาจารย์ที่ปรึกษา</td></tr>' : myMeetings.map(m => `
          <tr>
            <td>${formatThaiDate(m.date)}</td>
            <td>${escapeHTML(m.summary)}</td>
            <td>${escapeHTML(m.nextTask)}</td>
            <td>${m.acknowledged ? '<span class="status-badge status-approved">ยืนยันรับทราบแล้ว</span>' : '<span class="status-badge status-pending">รอยืนยัน</span>'}</td>
          </tr>
        `).join('')}
      </tbody>
    `;
  }

  if (currentUser.role === 'advisor') {
    const myApprovedReqs = state.advisorRequests.filter(r => r.advisorId === currentUser.id && r.status === 'approved');
    const container = document.getElementById('advisorStudentList');
    if (myApprovedReqs.length === 0) {
      container.innerHTML = '<p class="subtitle">ยังไม่มีนิสิตในความดูแลที่ได้รับการอนุมัติ</p>';
    } else {
      container.innerHTML = myApprovedReqs.map(req => {
        const stu = getUserById(req.studentId);
        const t = state.topics.find(tp => tp.studentId === req.studentId);
        const stuMeetings = state.meetings.filter(m => m.studentId === req.studentId);

        return `
          <div style="border:1px solid var(--border-gray); border-radius:8px; padding:16px; margin-bottom:16px;">
            <h4>${escapeHTML(stu.name)} (${escapeHTML(stu.code)})</h4>
            <p><strong>หัวข้อ (TH):</strong> ${escapeHTML(t.topicTh) || '-'}</p>
            <p><strong>หัวข้อ (EN):</strong> ${escapeHTML(t.topicEn) || '-'}</p>
            <div class="mt-10">
              ${t.steps.map((st, idx) => `
                <div class="flex-between" style="padding:8px 0; border-top:1px dashed var(--border-gray);">
                  <div>
                    <strong>${escapeHTML(st.name)}</strong> (${escapeHTML(st.status)})
                    ${st.link ? `— <span style="color:var(--orange-primary);">${escapeHTML(st.link)}</span>` : ''}
                  </div>
                  <button class="btn-dark btn-sm" onclick="openReviewStepModal('${stu.id}', ${idx})">ตรวจงาน / คอมเมนต์</button>
                </div>
              `).join('')}
            </div>

            <div class="mt-20" style="background:var(--bg-gray-light); padding:12px; border-radius:8px;">
              <strong>บันทึกการเข้าพบของนิสิต (${stuMeetings.length} ครั้ง):</strong>
              ${stuMeetings.length === 0 ? '<p class="subtitle mt-10">ยังไม่มีบันทึกการเข้าพบ</p>' : stuMeetings.map(m => `
                <div class="flex-between mt-10" style="padding-top:8px; border-top:1px solid var(--border-gray);">
                  <div>
                    <strong>${formatThaiDate(m.date)}:</strong> ${escapeHTML(m.summary)}
                    <div class="subtitle">มอบหมายถัดไป: ${escapeHTML(m.nextTask)}</div>
                  </div>
                  <div>
                    ${m.acknowledged
                      ? '<span class="status-badge status-approved">ยืนยันแล้ว</span>'
                      : `<button class="btn-success btn-sm" onclick="acknowledgeMeeting('${m.id}')">กดรับทราบ</button>`}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      }).join('');
    }
  }

  if (currentUser.role === 'admin') {
    const filterVal = document.getElementById('adminProgressFilter')?.value || 'ALL';
    const students = getUsersByRole('student').filter(stu => {
      const req = state.advisorRequests.find(r => r.studentId === stu.id && r.status === 'approved');
      const t = state.topics.find(tp => tp.studentId === stu.id);
      const passed = t ? t.steps.filter(s => s.status === 'ผ่าน').length : 0;

      if (filterVal === 'NO_ADVISOR') return !req;
      if (filterVal === 'INCOMPLETE') return passed < 4;
      if (filterVal === 'COMPLETED') return passed === 4;
      return true;
    });

    document.getElementById('adminProgressTable').innerHTML = `
      <thead>
        <tr>
          <th>รหัสนิสิต</th>
          <th>ชื่อ-นามสกุล</th>
          <th>อาจารย์ที่ปรึกษา</th>
          <th>หัวข้อสัมมนา</th>
          <th>เข้าพบ (ครั้ง)</th>
          <th>ความคืบหน้า</th>
        </tr>
      </thead>
      <tbody>
        ${students.map(stu => {
          const req = state.advisorRequests.find(r => r.studentId === stu.id && r.status === 'approved');
          const advName = req ? escapeHTML(getUserById(req.advisorId).name) : '<span style="color:var(--danger);">ยังไม่เลือก</span>';
          const t = state.topics.find(tp => tp.studentId === stu.id);
          const passed = t ? t.steps.filter(s => s.status === 'ผ่าน').length : 0;
          const meetCount = state.meetings.filter(m => m.studentId === stu.id && m.acknowledged).length;
          return `
            <tr>
              <td>${escapeHTML(stu.code)}</td>
              <td>${escapeHTML(stu.name)}</td>
              <td>${advName}</td>
              <td>${t && t.topicTh ? escapeHTML(t.topicTh) : '-'}</td>
              <td>${meetCount} ครั้ง</td>
              <td><span class="status-badge ${passed === 4 ? 'status-approved' : 'status-pending'}">ผ่านแล้ว ${passed}/4 ขั้นตอน</span></td>
            </tr>
          `;
        }).join('')}
      </tbody>
    `;
  }
}

function openAddMeetingModal() {
  const req = state.advisorRequests.find(r => r.studentId === currentUser.id && r.status === 'approved');
  if (!req) return showToast('ต้องได้รับการอนุมัติอาจารย์ที่ปรึกษาก่อนบันทึกการเข้าพบ', 'error');

  const todayStr = new Date().toISOString().split('T')[0];
  openModal('บันทึกการเข้าพบอาจารย์ที่ปรึกษา', `
    <div class="form-group">
      <label>วันที่เข้าพบ</label>
      <input type="date" id="meetDateInput" value="${todayStr}" />
    </div>
    <div class="form-group">
      <label>สรุปความคืบหน้า / สิ่งที่ปรึกษา</label>
      <textarea id="meetSummaryInput" rows="3" placeholder="เช่น นำเสนอโครงร่างบทที่ 1 และพิสูจน์ทฤษฎีบท..."></textarea>
    </div>
    <div class="form-group">
      <label>งานที่ได้รับมอบหมายสำหรับครั้งถัดไป</label>
      <textarea id="meetNextTaskInput" rows="2" placeholder="เช่น หาตัวอย่างประกอบเพิ่มเติม..."></textarea>
    </div>
    <button class="btn-primary" onclick="saveMeetingLog('${req.advisorId}')">บันทึกข้อมูล</button>
  `);
}

function saveMeetingLog(advisorId) {
  const date = document.getElementById('meetDateInput').value;
  const summary = document.getElementById('meetSummaryInput').value.trim();
  const nextTask = document.getElementById('meetNextTaskInput').value.trim() || '-';
  if (!date || !summary) return showToast('กรุณากรอกวันที่และสรุปความคืบหน้า', 'error');

  state.meetings.unshift({
    id: 'mt_' + Date.now(),
    studentId: currentUser.id,
    advisorId,
    date,
    summary,
    nextTask,
    acknowledged: false
  });
  pushNotification(advisorId, `นิสิต ${currentUser.name} บันทึกการเข้าพบวันที่ ${formatThaiDate(date)}`);
  saveState();
  closeModal();
  renderAll();
  showToast('บันทึกการเข้าพบอาจารย์เรียบร้อยแล้ว', 'success');
}

function acknowledgeMeeting(meetingId) {
  const m = state.meetings.find(item => item.id === meetingId);
  if (!m) return;
  m.acknowledged = true;
  pushNotification(m.studentId, `อาจารย์ ${currentUser.name} ยืนยันการเข้าพบวันที่ ${formatThaiDate(m.date)} แล้ว`);
  saveState();
  renderProgressTab();
  showToast('ยืนยันการเข้าพบเรียบร้อยแล้ว', 'success');
}

function selectStep(idx) {
  selectedStepIndex = idx;
  renderProgressTab();
}

function handleStepPdfSelect(e) {
  const file = e.target.files[0];
  if (file) {
    document.getElementById('stepLinkInput').value = `[ไฟล์แนบ PDF]: ${file.name}`;
  }
}

function saveStudentTopic() {
  const t = state.topics.find(tp => tp.studentId === currentUser.id);
  t.topicTh = document.getElementById('topicTh').value;
  t.topicEn = document.getElementById('topicEn').value;
  t.abstract = document.getElementById('topicAbstract').value;
  saveState();
  showToast('บันทึกหัวข้อสัมมนาและบทคัดย่อเรียบร้อยแล้ว', 'success');
}

function submitStepWork(idx) {
  const link = document.getElementById('stepLinkInput').value.trim();
  if (!link) return showToast('กรุณาระบุลิงก์หรือเลือกไฟล์ PDF ก่อนส่ง', 'error');
  const t = state.topics.find(tp => tp.studentId === currentUser.id);
  t.steps[idx].link = link;
  t.steps[idx].status = 'รอตรวจ';

  const req = state.advisorRequests.find(r => r.studentId === currentUser.id && r.status === 'approved');
  if (req) {
    pushNotification(req.advisorId, `นิสิต ${currentUser.name} ส่งงาน "${t.steps[idx].name}" ให้พิจารณา`);
  }
  saveState();
  renderProgressTab();
  showToast('ส่งงานให้อาจารย์ที่ปรึกษาพิจารณาแล้ว', 'success');
}

function openReviewStepModal(studentId, stepIdx) {
  const t = state.topics.find(tp => tp.studentId === studentId);
  const st = t.steps[stepIdx];
  openModal(`ตรวจงาน: ${st.name}`, `
    <p class="mb-10"><strong>ไฟล์/ลิงก์ที่ส่ง:</strong> ${escapeHTML(st.link) || 'ไม่มีไฟล์แนบ'}</p>
    <div class="form-group">
      <label>ผลการพิจารณา</label>
      <select id="reviewDecision">
        <option value="ผ่าน">ผ่าน (อนุมัติขั้นตอนนี้)</option>
        <option value="ส่งกลับแก้ไข">ส่งกลับแก้ไข</option>
      </select>
    </div>
    <div class="form-group">
      <label>คอมเมนต์ / ข้อเสนอแนะ</label>
      <textarea id="reviewComment" rows="3">${escapeHTML(st.comment)}</textarea>
    </div>
    <button class="btn-primary" onclick="saveStepReview('${studentId}', ${stepIdx})">บันทึกผลการตรวจ</button>
  `);
}

function saveStepReview(studentId, stepIdx) {
  const t = state.topics.find(tp => tp.studentId === studentId);
  const decision = document.getElementById('reviewDecision').value;
  t.steps[stepIdx].status = decision;
  t.steps[stepIdx].comment = document.getElementById('reviewComment').value;
  pushNotification(studentId, `อาจารย์ตรวจงาน "${t.steps[stepIdx].name}" แล้ว (ผล: ${decision})`);
  saveState();
  closeModal();
  renderAll();
  showToast('บันทึกผลการตรวจงานเรียบร้อยแล้ว', 'success');
}

function exportTopicsCSV() {
  const rows = [['รหัสนิสิต', 'ชื่อ-นามสกุล', 'อาจารย์ที่ปรึกษา', 'หัวข้อภาษาไทย', 'หัวข้อภาษาอังกฤษ']];
  getUsersByRole('student').forEach(stu => {
    const req = state.advisorRequests.find(r => r.studentId === stu.id && r.status === 'approved');
    const t = state.topics.find(tp => tp.studentId === stu.id);
    rows.push([
      stu.code,
      stu.name,
      req ? getUserById(req.advisorId).name : '-',
      t ? t.topicTh : '-',
      t ? t.topicEn : '-'
    ]);
  });
  downloadCSV(rows, 'seminar_topics_all.csv');
}

// ==================== 7. โมดูล 3: การสอบ ประเมินผล และเช็กเวลาชนแบบ 45 นาที ====================
function renderExamTab() {
  document.getElementById('studentExamView').classList.toggle('hidden', currentUser.role !== 'student');
  document.getElementById('advisorExamView').classList.toggle('hidden', currentUser.role !== 'advisor');
  document.getElementById('adminExamView').classList.toggle('hidden', currentUser.role !== 'admin');

  if (currentUser.role === 'student') {
    const approvedReq = state.advisorRequests.find(r => r.studentId === currentUser.id && r.status === 'approved');
    const myExam = state.exams.find(e => e.studentId === currentUser.id);
    const advisors = getUsersByRole('advisor');
    const btnCancel = document.getElementById('btnCancelExam');

    if (!approvedReq) {
      document.getElementById('examAdvisorDisplay').value = 'กรุณาให้อาจารย์ที่ปรึกษาอนุมัติก่อน';
    } else {
      const adv = getUserById(approvedReq.advisorId);
      document.getElementById('examAdvisorDisplay').value = adv.name;
      const otherAdvisors = advisors.filter(a => a.id !== adv.id);
      document.getElementById('examCommitteeSelect').innerHTML = otherAdvisors.map(a =>
        `<option value="${a.id}" ${myExam && a.id === myExam.committeeId ? 'selected' : ''}>${escapeHTML(a.name)}</option>`
      ).join('');
    }

    if (myExam) {
      btnCancel.classList.remove('hidden');
      document.getElementById('examDateTime').value = myExam.dateTime;
      document.getElementById('examRoom').value = myExam.room;
      const evaluatedCount = Object.keys(myExam.scores).length;
      const finalScore = calculateTotalScore(myExam);

      let scoreDetailHtml = '';
      if (evaluatedCount === 2 && state.revealScoresToStudents) {
        const feedbackHtml = Object.entries(myExam.scores).map(([graderId, sc]) => {
          const grader = getUserById(graderId);
          return `
            <div class="feedback-quote">
              <strong>ข้อเสนอแนะจาก ${escapeHTML(grader.name)}:</strong><br/>
              ${escapeHTML(sc.feedback) || 'ไม่มีข้อเสนอแนะเพิ่มเติม'}
            </div>
          `;
        }).join('');

        scoreDetailHtml = `
          <p class="mt-10" style="color:var(--success); font-weight:700; font-size:1.1rem;">คะแนนรวมเฉลี่ยของคุณ: ${finalScore.toFixed(2)} / 100 คะแนน</p>
          ${feedbackHtml}
        `;
      } else if (evaluatedCount === 2 && !state.revealScoresToStudents) {
        scoreDetailHtml = `<p class="subtitle mt-10">กรรมการประเมินครบแล้ว (รออาจารย์ประจำวิชาประกาศผลคะแนนอย่างเป็นทางการ)</p>`;
      }

      document.getElementById('studentExamResultBox').innerHTML = `
        <p><strong>วัน-เวลาสอบ:</strong> ${formatThaiDateTime(myExam.dateTime)} | <strong>ห้อง:</strong> ${escapeHTML(myExam.room)}</p>
        <p class="mt-10"><strong>สถานะการประเมิน:</strong> ${evaluatedCount === 2 ? '<span class="status-badge status-approved">ประเมินครบแล้ว (2/2 ท่าน)</span>' : `<span class="status-badge status-pending">รอผลประเมิน (ประเมินแล้ว ${evaluatedCount}/2 ท่าน)</span>`}</p>
        ${scoreDetailHtml}
      `;
    } else {
      btnCancel.classList.add('hidden');
      document.getElementById('studentExamResultBox').innerHTML = '<p class="subtitle">ยังไม่ได้กำหนดวันสอบ</p>';
    }
  }

  if (currentUser.role === 'advisor') {
    const myQueue = state.exams.filter(e => e.advisorId === currentUser.id || e.committeeId === currentUser.id);
    const queueBox = document.getElementById('advisorExamQueue');
    if (myQueue.length === 0) {
      queueBox.innerHTML = '<p class="subtitle">ยังไม่มีรายการนิสิตที่ต้องเข้าประเมิน</p>';
      return;
    }

    const simReached = document.getElementById('simExamTimeReached').checked;
    const now = new Date();

    queueBox.innerHTML = myQueue.map(exam => {
      const stu = getUserById(exam.studentId);
      const t = state.topics.find(tp => tp.studentId === exam.studentId);
      const canGrade = simReached || now >= new Date(exam.dateTime);
      const evaluatedCount = Object.keys(exam.scores).length;
      const alreadyGraded = Boolean(exam.scores[currentUser.id]);

      return `
        <div style="border:1px solid var(--border-gray); border-radius:8px; padding:16px; margin-bottom:12px;">
          <div class="flex-between">
            <div>
              <h4>${escapeHTML(stu.name)} (${escapeHTML(stu.code)})</h4>
              <p class="subtitle">หัวข้อ: ${t ? escapeHTML(t.topicTh) : '-'}</p>
              <p class="mt-10">📅 <strong>วัน-เวลาสอบ:</strong> ${formatThaiDateTime(exam.dateTime)} | 📍 <strong>สถานที่:</strong> ${escapeHTML(exam.room)}</p>
              <p class="mt-10">ความคืบหน้าการให้คะแนน: <span class="status-badge status-pending">ประเมินแล้ว ${evaluatedCount}/2 ท่าน</span></p>
            </div>
            <div>
              ${canGrade
                ? `<button class="btn-primary" onclick="openGradeModal('${exam.studentId}')">${alreadyGraded ? 'แก้ไขคะแนน' : 'กรอกคะแนน'}</button>`
                : `<button class="btn-outline" disabled>🔒 รอถึงเวลาสอบ</button>`
              }
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  if (currentUser.role === 'admin') {
    document.getElementById('weightMath').value = state.rubricWeights.math;
    document.getElementById('weightPres').value = state.rubricWeights.pres;
    document.getElementById('weightQa').value = state.rubricWeights.qa;
    document.getElementById('revealScoresToggle').checked = state.revealScoresToStudents;

    document.getElementById('adminScoreTable').innerHTML = `
      <thead>
        <tr>
          <th>รหัสนิสิต</th>
          <th>ชื่อ-นามสกุล</th>
          <th>หัวข้อสัมมนา</th>
          <th>กรรมการประเมิน</th>
          <th>คะแนนเฉลี่ยรวม (100%)</th>
        </tr>
      </thead>
      <tbody>
        ${state.exams.map(ex => {
          const stu = getUserById(ex.studentId);
          const t = state.topics.find(tp => tp.studentId === ex.studentId);
          const finalScore = calculateTotalScore(ex);
          return `
            <tr>
              <td>${escapeHTML(stu.code)}</td>
              <td>${escapeHTML(stu.name)}</td>
              <td>${t ? escapeHTML(t.topicTh) : '-'}</td>
              <td>${Object.keys(ex.scores).length} / 2 ท่าน</td>
              <td><strong>${finalScore !== null ? finalScore.toFixed(2) + ' คะแนน' : 'รอคะแนน'}</strong></td>
            </tr>
          `;
        }).join('')}
      </tbody>
    `;
  }
}

function submitExamSchedule() {
  const approvedReq = state.advisorRequests.find(r => r.studentId === currentUser.id && r.status === 'approved');
  if (!approvedReq) return showToast('ต้องได้รับการอนุมัติอาจารย์ที่ปรึกษาก่อนจึงจะนัดสอบได้', 'error');

  const advisorId = approvedReq.advisorId;
  const committeeId = document.getElementById('examCommitteeSelect').value;
  const dateTime = document.getElementById('examDateTime').value;
  const room = document.getElementById('examRoom').value.trim();
  const conflictBox = document.getElementById('examConflictAlert');

  if (!dateTime || !room) return showToast('กรุณาระบุวัน-เวลาสอบและห้องสอบให้ครบถ้วน', 'error');

  // ตรวจสอบคิวสอบชนกันแบบช่วงเวลา 45 นาที (อาจารย์ หรือ ห้องสอบ)
  const newStartMs = new Date(dateTime).getTime();
  const durationMs = EXAM_DURATION_MINUTES * 60 * 1000;

  const conflict = state.exams.find(ex => {
    if (ex.studentId === currentUser.id) return false;
    const exStartMs = new Date(ex.dateTime).getTime();
    const isOverlapping = Math.abs(newStartMs - exStartMs) < durationMs;
    if (!isOverlapping) return false;

    const teacherBusy = [ex.advisorId, ex.committeeId].includes(advisorId) || [ex.advisorId, ex.committeeId].includes(committeeId);
    const roomBusy = ex.room.toLowerCase() === room.toLowerCase();
    return teacherBusy || roomBusy;
  });

  if (conflict) {
    const conflictStu = getUserById(conflict.studentId);
    conflictBox.textContent = `⚠️ เวลาสอบทับซ้อนกับคิวของนิสิต ${conflictStu.name} (${formatThaiDateTime(conflict.dateTime)} ณ ${conflict.room}) กรุณาเว้นระยะห่างอย่างน้อย ${EXAM_DURATION_MINUTES} นาที หรือเปลี่ยนห้องสอบ`;
    conflictBox.classList.remove('hidden');
    return;
  }

  conflictBox.classList.add('hidden');
  state.exams = state.exams.filter(e => e.studentId !== currentUser.id);
  state.exams.push({
    studentId: currentUser.id,
    advisorId,
    committeeId,
    dateTime,
    room,
    scores: {}
  });

  pushNotification(advisorId, `นิสิต ${currentUser.name} นัดสอบสัมมนาวันที่ ${formatThaiDateTime(dateTime)} ณ ${room}`);
  pushNotification(committeeId, `นิสิต ${currentUser.name} เลือกท่านเป็นกรรมการสอบวันที่ ${formatThaiDateTime(dateTime)} ณ ${room}`);

  saveState();
  renderAll();
  showToast('ยืนยันกำหนดการสอบและส่งแจ้งเตือนเรียบร้อยแล้ว', 'success');
}

function cancelExamSchedule() {
  if (!confirm('ต้องการยกเลิกกำหนดการสอบปัจจุบันใช่หรือไม่?')) return;
  const ex = state.exams.find(e => e.studentId === currentUser.id);
  if (ex) {
    pushNotification(ex.advisorId, `นิสิต ${currentUser.name} ยกเลิกกำหนดการสอบวันที่ ${formatThaiDateTime(ex.dateTime)}`);
    pushNotification(ex.committeeId, `นิสิต ${currentUser.name} ยกเลิกกำหนดการสอบวันที่ ${formatThaiDateTime(ex.dateTime)}`);
  }
  state.exams = state.exams.filter(e => e.studentId !== currentUser.id);
  document.getElementById('examDateTime').value = '';
  document.getElementById('examRoom').value = '';
  saveState();
  renderAll();
  showToast('ยกเลิกกำหนดการสอบเรียบร้อยแล้ว', 'info');
}

function openGradeModal(studentId) {
  const ex = state.exams.find(e => e.studentId === studentId);
  const existing = ex.scores[currentUser.id] || { math: 80, pres: 80, qa: 80, feedback: '' };
  openModal('แบบฟอร์มประเมินผลการสอบสัมมนา', `
    <div class="form-group">
      <label>เนื้อหาทางคณิตศาสตร์ (เต็ม 100 - น้ำหนัก ${state.rubricWeights.math}%)</label>
      <input type="number" id="scoreMath" min="0" max="100" value="${existing.math}" />
    </div>
    <div class="form-group">
      <label>การนำเสนอและสไลด์ (เต็ม 100 - น้ำหนัก ${state.rubricWeights.pres}%)</label>
      <input type="number" id="scorePres" min="0" max="100" value="${existing.pres}" />
    </div>
    <div class="form-group">
      <label>การตอบคำถาม (เต็ม 100 - น้ำหนัก ${state.rubricWeights.qa}%)</label>
      <input type="number" id="scoreQa" min="0" max="100" value="${existing.qa}" />
    </div>
    <div class="form-group">
      <label>ข้อเสนอแนะเพิ่มเติมหลังจบการนำเสนอ</label>
      <textarea id="scoreFeedback" rows="3">${escapeHTML(existing.feedback)}</textarea>
    </div>
    <button class="btn-primary" onclick="saveExamGrade('${studentId}')">บันทึกคะแนนประเมิน</button>
  `);
}

function saveExamGrade(studentId) {
  const ex = state.exams.find(e => e.studentId === studentId);
  ex.scores[currentUser.id] = {
    math: Number(document.getElementById('scoreMath').value),
    pres: Number(document.getElementById('scorePres').value),
    qa: Number(document.getElementById('scoreQa').value),
    feedback: document.getElementById('scoreFeedback').value
  };
  pushNotification(studentId, `อาจารย์ ${currentUser.name} บันทึกผลการประเมินการสอบของคุณแล้ว`);
  saveState();
  closeModal();
  renderAll();
  showToast('บันทึกคะแนนประเมินเรียบร้อยแล้ว', 'success');
}

function saveRubricWeights() {
  const math = Number(document.getElementById('weightMath').value);
  const pres = Number(document.getElementById('weightPres').value);
  const qa = Number(document.getElementById('weightQa').value);
  if (math + pres + qa !== 100) return showToast('ผลรวมสัดส่วนคะแนนต้องเท่ากับ 100%', 'error');
  state.rubricWeights = { math, pres, qa };
  saveState();
  renderExamTab();
  showToast('บันทึกเกณฑ์สัดส่วนคะแนนเรียบร้อยแล้ว', 'success');
}

function toggleScoreVisibility() {
  state.revealScoresToStudents = document.getElementById('revealScoresToggle').checked;
  saveState();
  showToast(state.revealScoresToStudents ? 'เปิดให้นิสิตดูคะแนนและคอมเมนต์แล้ว' : 'ซ่อนคะแนนจากนิสิตแล้ว', 'info');
}

function calculateTotalScore(exam) {
  const entries = Object.values(exam.scores);
  if (entries.length === 0) return null;
  const w = state.rubricWeights;
  const totals = entries.map(s => (s.math * w.math + s.pres * w.pres + s.qa * w.qa) / 100);
  return totals.reduce((a, b) => a + b, 0) / totals.length;
}

function exportScoresCSV() {
  const rows = [['รหัสนิสิต', 'ชื่อ-นามสกุล', 'หัวข้อสัมมนา', 'จำนวนกรรมการที่ประเมิน', 'คะแนนรวมเฉลี่ย']];
  state.exams.forEach(ex => {
    const stu = getUserById(ex.studentId);
    const t = state.topics.find(tp => tp.studentId === ex.studentId);
    const score = calculateTotalScore(ex);
    rows.push([
      stu.code,
      stu.name,
      t ? t.topicTh : '-',
      `${Object.keys(ex.scores).length}/2`,
      score !== null ? score.toFixed(2) : 'รอผล'
    ]);
  });
  downloadCSV(rows, 'seminar_scores_summary.csv');
}

// ==================== 8. โมดูล 4: เอกสารกลาง ====================
function renderDocsTab() {
  document.getElementById('manageDocsBox').classList.toggle('hidden', currentUser.role === 'student');
  const keyword = document.getElementById('docSearch').value.toLowerCase();
  const cat = document.getElementById('docFilterCat').value;

  const filtered = state.documents.filter(d => {
    return d.title.toLowerCase().includes(keyword) && (cat === 'ALL' || d.category === cat);
  });

  document.getElementById('docsList').innerHTML = filtered.map(d => `
    <div style="border:1px solid var(--border-gray); border-radius:8px; padding:14px; display:flex; justify-content:space-between; align-items:center;">
      <div>
        <span class="status-badge status-pending mb-10">${escapeHTML(d.category)}</span>
        <h4>${escapeHTML(d.title)}</h4>
        <small class="subtitle">ไฟล์: ${escapeHTML(d.url)} | อัปเดตล่าสุด: ${formatThaiDate(d.updatedAt)}</small>
      </div>
      <div style="display:flex; gap:6px;">
        <button class="btn-primary btn-sm" onclick="showToast('กำลังดาวน์โหลดเอกสาร: ${escapeHTML(d.url)}', 'info')">ดาวน์โหลด</button>
        ${currentUser.role !== 'student' ? `<button class="btn-danger btn-sm" onclick="deleteDocument('${d.id}')">ลบ</button>` : ''}
      </div>
    </div>
  `).join('');
}

function handleDocFileSelect(e) {
  const file = e.target.files[0];
  if (file) {
    uploadedDocTempName = file.name;
    document.getElementById('docUrl').value = file.name;
  }
}

function addDocument() {
  const title = document.getElementById('docTitle').value.trim();
  const category = document.getElementById('docCategory').value;
  const url = document.getElementById('docUrl').value.trim() || uploadedDocTempName || 'document.pdf';
  if (!title) return showToast('กรุณากรอกชื่อเอกสาร', 'error');

  state.documents.unshift({
    id: 'doc_' + Date.now(),
    title,
    category,
    url,
    updatedAt: new Date().toISOString().split('T')[0]
  });
  document.getElementById('docTitle').value = '';
  document.getElementById('docUrl').value = '';
  uploadedDocTempName = '';
  saveState();
  renderDocsTab();
  showToast('เผยแพร่เอกสารกลางเรียบร้อยแล้ว', 'success');
}

function deleteDocument(id) {
  state.documents = state.documents.filter(d => d.id !== id);
  saveState();
  renderDocsTab();
  showToast('ลบเอกสารแล้ว', 'info');
}

// ==================== 9. โมดูล 5: โปรไฟล์ส่วนตัว (พร้อมย่อขนาดรูปอัตโนมัติ) ====================
function renderProfileTab() {
  document.getElementById('profileImgPreview').src = currentUser.avatar;
  document.getElementById('profName').value = currentUser.name;
  document.getElementById('profCode').value = currentUser.code;
  document.getElementById('profEmail').value = currentUser.email;
  document.getElementById('profPhone').value = currentUser.phone;

  const expBox = document.getElementById('profExpertiseBox');
  if (currentUser.role === 'advisor') {
    expBox.classList.remove('hidden');
    document.getElementById('profExpertise').value = currentUser.expertise || '';
  } else {
    expBox.classList.add('hidden');
  }
}

function previewAvatar(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    const img = new Image();
    img.onload = () => {
      // ย่อขนาดรูปเหลือ 160x160px เพื่อประหยัดพื้นที่ localStorage
      const canvas = document.createElement('canvas');
      canvas.width = 160;
      canvas.height = 160;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, 160, 160);
      const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.8);

      const userObj = getUserById(currentUser.id);
      userObj.avatar = compressedDataUrl;
      document.getElementById('profileImgPreview').src = compressedDataUrl;
      saveState();
      showToast('อัปเดตรูปโปรไฟล์เรียบร้อยแล้ว', 'success');
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

function saveProfile() {
  const userObj = getUserById(currentUser.id);
  userObj.phone = document.getElementById('profPhone').value;
  if (userObj.role === 'advisor') {
    userObj.expertise = document.getElementById('profExpertise').value;
  }
  const newPass = document.getElementById('profNewPass').value;
  if (newPass) {
    userObj.password = newPass;
    document.getElementById('profNewPass').value = '';
  }
  saveState();
  renderAll();
  showToast('บันทึกข้อมูลโปรไฟล์เรียบร้อยแล้ว', 'success');
}

// ==================== 10. โมดูล 6: ประกาศและกำหนดการ (แก้บั๊กนับวัน) ====================
function renderNewsTab() {
  document.getElementById('adminNewsBox').classList.toggle('hidden', currentUser.role !== 'admin');

  const sortedNews = [...state.announcements].sort((a, b) => Number(b.pinned) - Number(a.pinned));
  document.getElementById('announcementList').innerHTML = sortedNews.map(n => `
    <div class="news-item ${n.pinned ? 'pinned' : ''}">
      <div class="flex-between">
        <strong>${n.pinned ? '📌 ' : ''}${escapeHTML(n.title)}</strong>
        ${currentUser.role === 'admin' ? `<button class="btn-outline btn-sm" onclick="deleteAnnouncement('${n.id}')">ลบ</button>` : ''}
      </div>
      <p class="mt-10">${escapeHTML(n.content)}</p>
      <small class="subtitle">ประกาศเมื่อ: ${formatThaiDate(n.date)}</small>
    </div>
  `).join('');

  // เซ็ตเวลาของวันนี้เป็น 00:00:00 เพื่อคำนวณจำนวนวันได้แม่นยำ
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  document.getElementById('timelineList').innerHTML = state.timeline.map(t => {
    const [y, m, d] = t.date.split('-').map(Number);
    const targetDate = new Date(y, m - 1, d);
    const diffDays = Math.round((targetDate - today) / (1000 * 60 * 60 * 24));
    const isUrgent = diffDays >= 0 && diffDays <= 7;
    const dayText = diffDays === 0 ? '(วันนี้!)' : `(อีก ${diffDays} วัน)`;

    return `
      <div class="timeline-item ${isUrgent ? 'timeline-urgent' : ''}">
        <span>${isUrgent ? '⏰ ' : '📅 '}${escapeHTML(t.title)}</span>
        <span>${formatThaiDate(t.date)} ${isUrgent ? dayText : ''}</span>
      </div>
    `;
  }).join('');

  document.getElementById('presentationScheduleTable').innerHTML = `
    <thead>
      <tr>
        <th>วัน-เวลา</th>
        <th>ห้องสอบ / ลิงก์</th>
        <th>ผู้นำเสนอ</th>
        <th>หัวข้อสัมมนา</th>
        <th>คณะกรรมการ</th>
      </tr>
    </thead>
    <tbody>
      ${state.exams.map(ex => {
        const stu = getUserById(ex.studentId);
        const t = state.topics.find(tp => tp.studentId === ex.studentId);
        return `
          <tr>
            <td>${formatThaiDateTime(ex.dateTime)}</td>
            <td>${escapeHTML(ex.room)}</td>
            <td>${escapeHTML(stu.name)} (${escapeHTML(stu.code)})</td>
            <td>${t ? escapeHTML(t.topicTh) : '-'}</td>
            <td>${escapeHTML(getUserById(ex.advisorId).name)}, ${escapeHTML(getUserById(ex.committeeId).name)}</td>
          </tr>
        `;
      }).join('')}
    </tbody>
  `;
}

function addAnnouncement() {
  const title = document.getElementById('newsTitle').value.trim();
  const content = document.getElementById('newsContent').value.trim();
  const pinned = document.getElementById('newsPinned').checked;
  if (!title) return showToast('กรุณากรอกหัวข้อประกาศ', 'error');

  state.announcements.unshift({
    id: 'news_' + Date.now(),
    title,
    content,
    pinned,
    date: new Date().toISOString().split('T')[0]
  });
  document.getElementById('newsTitle').value = '';
  document.getElementById('newsContent').value = '';
  saveState();
  renderNewsTab();
  showToast('โพสต์ประกาศเรียบร้อยแล้ว', 'success');
}

function deleteAnnouncement(id) {
  state.announcements = state.announcements.filter(n => n.id !== id);
  saveState();
  renderNewsTab();
  showToast('ลบประกาศแล้ว', 'info');
}

function addTimelineItem() {
  const title = document.getElementById('schedTitle').value.trim();
  const date = document.getElementById('schedDate').value;
  if (!title || !date) return showToast('กรุณากรอกชื่อกำหนดการและวันที่', 'error');

  state.timeline.push({ id: 'tl_' + Date.now(), title, date });
  state.timeline.sort((a, b) => a.date.localeCompare(b.date));
  document.getElementById('schedTitle').value = '';
  saveState();
  renderNewsTab();
  showToast('เพิ่มกำหนดการในปฏิทินแล้ว', 'success');
}

// ==================== 11. Modal & CSV Export ====================
function openModal(title, bodyHtml) {
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').innerHTML = bodyHtml;
  document.getElementById('modalBackdrop').classList.remove('hidden');
}

function closeModal() {
  document.getElementById('modalBackdrop').classList.add('hidden');
}

function downloadCSV(rows, filename) {
  const csvContent = '\uFEFF' + rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
}