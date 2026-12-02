/**
 * Smart Campus Reporting - Kampus UPI di Cibiru
 * Shared Data, UI Helpers, Navigation & Isolated Role Switcher
 */

(function () {
  'use strict';

  // =========================================================================
  // 1. KONFIGURASI & DATA DUMMY KONTEKSTUAL UPI DI CIBIRU
  // =========================================================================
  const ROLE_PROFILES = {
    pelapor: {
      key: 'pelapor',
      label: 'Pelapor',
      name: 'Raihan Firdaus',
      subtitle: 'Mahasiswa • 2501651',
      initials: 'RF',
      greeting: 'Selamat datang kembali, Raihan',
    },
    petugas: {
      key: 'petugas',
      label: 'Petugas Sarpras',
      name: 'Hendra Wijaya, S.T.',
      subtitle: 'Petugas Sarpras • Unit Teknis',
      initials: 'HW',
      greeting: 'Panel Kerja Petugas Sarpras',
    },
    superadmin: {
      key: 'superadmin',
      label: 'Superadmin',
      name: 'Dr. Eng. Munawir, M.T.',
      subtitle: 'Superadmin • Wakil Direktur',
      initials: 'MW',
      greeting: 'Ringkasan Eksekutif Sarpras',
    },
  };

  const FACILITY_CATEGORIES = {
    'Kelistrikan': [
      'Panel Listrik MCB',
      'Stopkontak Dinding',
      'Lampu LED Ruang Kelas',
      'Saklar Utama',
    ],
    'Pendingin Ruangan/AC': [
      'AC Split Daikin 2PK',
      'AC Standing Floor 3PK',
      'Remote & Termostat AC',
    ],
    'Jaringan & Wi-Fi': [
      'Access Point Wi-Fi',
      'Port LAN / RJ45',
      'Switch Jaringan Lantai',
    ],
    'Perangkat Kelas/Proyektor': [
      'Proyektor Epson EB-X500',
      'Layar Proyektor Motorized',
      'Kabel HDMI / VGA Podium',
      'Speaker Aktif Kelas',
    ],
    'Furnitur & Bangunan': [
      'Kursi Kuliah',
      'Meja Dosen',
      'Pintu & Kunci Ruang',
      'Papan Tulis Whiteboard',
      'Plafon & Atap',
    ],
  };

  const CAMPUS_LOCATIONS = [
    'Gedung Utama - Ruang Rapat Lantai 2',
    'Gedung Perkuliahan A - Ruang A.105',
    'Gedung Perkuliahan A - Ruang A.203',
    'Gedung Perkuliahan B - Ruang B.104',
    'Gedung Perkuliahan B - Ruang B.201',
    'Laboratorium Komputer - Lab RPL 1',
    'Laboratorium Komputer - Lab Jaringan',
    'Perpustakaan - Ruang Baca Lantai 2',
  ];

  const INITIAL_TICKETS = [
    {
      id: 'TIK-2026-005',
      facility: 'Panel Listrik MCB',
      category: 'Kelistrikan',
      location: 'Laboratorium Komputer - Lab Jaringan',
      reporter: 'Dr. Eng. Munawir, M.T. (Dosen)',
      isOwnReport: false,
      date: '02 Des 2026, 07:50',
      priority: 'Darurat',
      status: 'Pending',
      description:
        'MCB jalur stopkontak baris tengah sering turun (trip) dan tercium bau panas ringan saat seluruh perangkat praktik jaringan dinyalakan.',
      photo: './assets/bukti-ac.jpg',
      timeline: [
        {
          status: 'Pending',
          title: 'Laporan Dibuat',
          time: '02 Des 2026, 07:50 WIB',
          actor: 'Dr. Eng. Munawir, M.T.',
          note: 'Tiket masuk ke sistem dan menunggu verifikasi Petugas Sarpras.',
        },
      ],
    },
    {
      id: 'TIK-2026-001',
      facility: 'Proyektor Epson EB-X500',
      category: 'Perangkat Kelas/Proyektor',
      location: 'Gedung Perkuliahan A - Ruang A.203',
      reporter: 'Raihan Firdaus (2501651 - Mahasiswa)',
      isOwnReport: true,
      date: '01 Des 2026, 08:45',
      priority: 'Tinggi',
      status: 'Diproses',
      description:
        'Tampilan proyektor berkedip merah dan sering mati mendadak setelah 10 menit digunakan saat perkuliahan Pemrograman Web.',
      photo: './assets/bukti-ac.jpg',
      timeline: [
        {
          status: 'Pending',
          title: 'Laporan Dibuat',
          time: '01 Des 2026, 08:45 WIB',
          actor: 'Raihan Firdaus',
          note: 'Laporan kerusakan perangkat kelas diterima sistem.',
        },
        {
          status: 'Diproses',
          title: 'Penetapan Prioritas & Pengerjaan',
          time: '01 Des 2026, 10:15 WIB',
          actor: 'Hendra Wijaya, S.T. (Petugas Sarpras)',
          note: 'Prioritas ditetapkan Tinggi. Teknisi sedang memeriksa lampu & filter proyektor.',
        },
      ],
    },
    {
      id: 'TIK-2026-002',
      facility: 'Access Point Wi-Fi',
      category: 'Jaringan & Wi-Fi',
      location: 'Perpustakaan - Ruang Baca Lantai 2',
      reporter: 'Siti Nurhaliza (2501412 - Mahasiswa)',
      isOwnReport: false,
      date: '01 Des 2026, 13:20',
      priority: 'Sedang',
      status: 'Pending',
      description:
        'Sinyal Wi-Fi UPI-Net di area baca lantai 2 sering terputus dan perangkat tidak mendapatkan alamat IP sejak pagi.',
      photo: './assets/bukti-ac.jpg',
      timeline: [
        {
          status: 'Pending',
          title: 'Laporan Dibuat',
          time: '01 Des 2026, 13:20 WIB',
          actor: 'Siti Nurhaliza',
          note: 'Menunggu penugasan tim jaringan Sarpras.',
        },
      ],
    },
    {
      id: 'TIK-2026-004',
      facility: 'AC Split Daikin 2PK',
      category: 'Pendingin Ruangan/AC',
      location: 'Gedung Perkuliahan A - Ruang A.105',
      reporter: 'Raihan Firdaus (2501651 - Mahasiswa)',
      isOwnReport: true,
      date: '30 Nov 2026, 09:30',
      priority: 'Tinggi',
      status: 'Selesai',
      description:
        'Unit indoor AC meneteskan air cukup deras ke dinding dan lantai dekat papan tulis, serta hembusan angin terasa kurang dingin saat ruangan penuh mahasiswa.',
      photo: './assets/bukti-ac.jpg',
      timeline: [
        {
          status: 'Pending',
          title: 'Laporan Dibuat',
          time: '30 Nov 2026, 09:30 WIB',
          actor: 'Raihan Firdaus',
          note: 'Laporan diterima dengan lampiran foto kebocoran air pada unit indoor.',
        },
        {
          status: 'Diproses',
          title: 'Penetapan Prioritas & Pengerjaan',
          time: '30 Nov 2026, 11:00 WIB',
          actor: 'Hendra Wijaya, S.T. (Petugas Sarpras)',
          note: 'Prioritas ditetapkan Tinggi. Pembersihan saluran pembuangan kondensat dan pengecekan freon dijadwalkan.',
        },
        {
          status: 'Selesai',
          title: 'Perbaikan Rampung',
          time: '01 Des 2026, 14:20 WIB',
          actor: 'Hendra Wijaya, S.T. (Petugas Sarpras)',
          note: 'Saluran drainase AC telah dibersihkan dan unit kembali dingin normal. Menunggu konfirmasi & ulasan pelapor.',
        },
      ],
    },
    {
      id: 'TIK-2026-003',
      facility: 'Kursi Kuliah',
      category: 'Furnitur & Bangunan',
      location: 'Gedung Perkuliahan B - Ruang B.104',
      reporter: 'Raihan Firdaus (2501651 - Mahasiswa)',
      isOwnReport: true,
      date: '29 Nov 2026, 10:15',
      priority: 'Rendah',
      status: 'Closed',
      description:
        'Tiga unit kursi kuliah di baris belakang mengalami engsel meja lipat yang longgar dan baut terlepas.',
      photo: './assets/bukti-ac.jpg',
      rating: 5,
      feedback: 'Perbaikan cepat dan kursi sudah kokoh kembali. Terima kasih tim Sarpras.',
      timeline: [
        {
          status: 'Pending',
          title: 'Laporan Dibuat',
          time: '29 Nov 2026, 10:15 WIB',
          actor: 'Raihan Firdaus',
          note: 'Laporan kerusakan furnitur kelas diterima.',
        },
        {
          status: 'Diproses',
          title: 'Penetapan Prioritas & Pengerjaan',
          time: '29 Nov 2026, 13:00 WIB',
          actor: 'Hendra Wijaya, S.T. (Petugas Sarpras)',
          note: 'Prioritas Rendah. Penggantian baut dan pengencangan engsel dilakukan.',
        },
        {
          status: 'Selesai',
          title: 'Perbaikan Rampung',
          time: '30 Nov 2026, 09:00 WIB',
          actor: 'Hendra Wijaya, S.T. (Petugas Sarpras)',
          note: 'Ketiga kursi telah diperbaiki dan siap digunakan.',
        },
        {
          status: 'Closed',
          title: 'Feedback & Arsip',
          time: '30 Nov 2026, 16:40 WIB',
          actor: 'Raihan Firdaus',
          note: 'Pelapor memberikan rating 5/5 bintang. Tiket resmi ditutup.',
        },
      ],
    },
    {
      id: 'TIK-2026-006',
      facility: 'Lampu LED Ruang Kelas',
      category: 'Kelistrikan',
      location: 'Gedung Utama - Ruang Rapat Lantai 2',
      reporter: 'Ahmad Fauzi, S.T. (Tenaga Kependidikan)',
      isOwnReport: false,
      date: '28 Nov 2026, 15:10',
      priority: 'Rendah',
      status: 'Closed',
      description: 'Dua buah lampu panel LED di sisi kanan ruang rapat mati total.',
      photo: './assets/bukti-ac.jpg',
      rating: 5,
      feedback: 'Sudah diganti dengan lampu baru, ruangan kembali terang.',
      timeline: [
        {
          status: 'Pending',
          title: 'Laporan Dibuat',
          time: '28 Nov 2026, 15:10 WIB',
          actor: 'Ahmad Fauzi, S.T.',
          note: 'Laporan diterima.',
        },
        {
          status: 'Diproses',
          title: 'Penetapan Prioritas & Pengerjaan',
          time: '28 Nov 2026, 16:00 WIB',
          actor: 'Hendra Wijaya, S.T. (Petugas Sarpras)',
          note: 'Penggantian unit lampu LED 18W.',
        },
        {
          status: 'Selesai',
          title: 'Perbaikan Rampung',
          time: '29 Nov 2026, 08:30 WIB',
          actor: 'Hendra Wijaya, S.T. (Petugas Sarpras)',
          note: 'Lampu menyala normal.',
        },
        {
          status: 'Closed',
          title: 'Feedback & Arsip',
          time: '29 Nov 2026, 10:05 WIB',
          actor: 'Ahmad Fauzi, S.T.',
          note: 'Tiket ditutup oleh pelapor.',
        },
      ],
    },
  ];

  const NOTIFICATIONS_BY_ROLE = {
    pelapor: [
      {
        title: 'Perbaikan Rampung (#TIK-2026-004)',
        desc: 'AC Split Daikin 2PK di Ruang A.105 selesai diperbaiki. Beri ulasan Anda.',
        time: '1 jam lalu',
        unread: true,
        href: 'detail-tiket.html?id=TIK-2026-004',
      },
      {
        title: 'Status Diperbarui (#TIK-2026-001)',
        desc: 'Proyektor Epson EB-X500 sedang dalam penanganan teknisi Sarpras.',
        time: '3 jam lalu',
        unread: true,
        href: 'detail-tiket.html?id=TIK-2026-001',
      },
      {
        title: 'Tiket Ditutup (#TIK-2026-003)',
        desc: 'Terima kasih telah mengirimkan ulasan untuk perbaikan Kursi Kuliah.',
        time: '2 hari lalu',
        unread: false,
        href: 'detail-tiket.html?id=TIK-2026-003',
      },
    ],
    petugas: [
      {
        title: 'Tiket Darurat Baru (#TIK-2026-005)',
        desc: 'Panel Listrik MCB di Lab Jaringan dilaporkan sering trip.',
        time: '15 menit lalu',
        unread: true,
        href: 'detail-tiket.html?id=TIK-2026-005',
      },
      {
        title: 'Laporan Baru (#TIK-2026-002)',
        desc: 'Access Point Wi-Fi di Perpustakaan Lantai 2 menunggu verifikasi.',
        time: '4 jam lalu',
        unread: true,
        href: 'detail-tiket.html?id=TIK-2026-002',
      },
    ],
    superadmin: [
      {
        title: '1 Laporan Prioritas Darurat',
        desc: 'Panel Listrik MCB di Lab Jaringan memerlukan perhatian segera.',
        time: '15 menit lalu',
        unread: true,
        href: 'detail-tiket.html?id=TIK-2026-005',
      },
      {
        title: 'Rekapitulasi Mingguan Tersedia',
        desc: 'Tingkat penyelesaian laporan bulan ini mencapai 83%.',
        time: 'Hari ini, 08:00',
        unread: false,
        href: 'dashboard.html',
      },
    ],
  };

  // =========================================================================
  // 2. STATE & STORAGE HELPERS
  // =========================================================================
  function getTickets() {
    try {
      const saved = sessionStorage.getItem('smart_campus_tickets');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      // ignore storage errors
    }
    return JSON.parse(JSON.stringify(INITIAL_TICKETS));
  }

  function saveTickets(tickets) {
    try {
      sessionStorage.setItem('smart_campus_tickets', JSON.stringify(tickets));
    } catch (e) {
      // ignore storage errors
    }
  }

  function getDefaultRole() {
    return 'pelapor';
  }

  // =========================================================================
  // START DEMO ROLE SWITCHER (HAPUS BLOK INI UNTUK PRODUKSI)
  // =========================================================================
  function getDemoRole() {
    const switcher = document.getElementById('demo-role-switcher');
    if (!switcher) {
      return getDefaultRole();
    }
    try {
      const stored = localStorage.getItem('smart_campus_demo_role');
      if (stored && ROLE_PROFILES[stored]) return stored;
    } catch (e) {
      // ignore storage errors
    }
    return getDefaultRole();
  }

  function setDemoRole(role) {
    if (!ROLE_PROFILES[role]) return;
    try {
      localStorage.setItem('smart_campus_demo_role', role);
    } catch (e) {
      // ignore storage errors
    }
    updateDemoSwitcherUI(role);
    applyRoleToPage(role);
  }

  function updateDemoSwitcherUI(activeRole) {
    const buttons = document.querySelectorAll('[data-demo-role]');
    buttons.forEach((btn) => {
      const isMatch = btn.getAttribute('data-demo-role') === activeRole;
      if (isMatch) {
        btn.classList.add('bg-[#1D3E7A]', 'text-white', 'border-[#1D3E7A]');
        btn.classList.remove('bg-white', 'text-[#64748B]', 'border-[#E2E8F0]', 'hover:text-[#0F172A]');
      } else {
        btn.classList.remove('bg-[#1D3E7A]', 'text-white', 'border-[#1D3E7A]');
        btn.classList.add('bg-white', 'text-[#64748B]', 'border-[#E2E8F0]', 'hover:text-[#0F172A]');
      }
    });
  }

  function initDemoRoleSwitcher() {
    const switcher = document.getElementById('demo-role-switcher');
    if (!switcher) return;
    const currentRole = getDemoRole();
    updateDemoSwitcherUI(currentRole);
    switcher.querySelectorAll('[data-demo-role]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextRole = btn.getAttribute('data-demo-role');
        setDemoRole(nextRole);
        showToast(`Mode pratinjau diubah ke ${ROLE_PROFILES[nextRole].label}`, 'info');
      });
    });
  }
  // =========================================================================
  // END DEMO ROLE SWITCHER
  // =========================================================================

  function getActiveRole() {
    if (typeof getDemoRole === 'function') {
      return getDemoRole();
    }
    return getDefaultRole();
  }

  // =========================================================================
  // 3. BADGE & UI RENDERERS
  // =========================================================================
  function renderStatusBadge(status) {
    const map = {
      Pending: 'bg-[#FEF3C7] text-[#92400E]',
      Diproses: 'bg-[#DBEAFE] text-[#1E40AF]',
      Selesai: 'bg-[#DCFCE7] text-[#166534]',
      Closed: 'bg-[#F1F5F9] text-[#475569]',
    };
    const cls = map[status] || 'bg-[#F1F5F9] text-[#475569]';
    return `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${cls}">${status}</span>`;
  }

  function renderPriorityBadge(priority) {
    const map = {
      Rendah: 'bg-[#F1F5F9] text-[#475569]',
      Sedang: 'bg-[#E0F2FE] text-[#0369A1]',
      Tinggi: 'bg-[#FFEDD5] text-[#C2410C]',
      Darurat: 'bg-[#FEE2E2] text-[#991B1B]',
    };
    const cls = map[priority] || 'bg-[#F1F5F9] text-[#475569]';
    return `<span class="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-semibold ${cls}">${priority}</span>`;
  }

  function showToast(message, type = 'success') {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0';
      document.body.appendChild(container);
    }

    const colorMap = {
      success: 'border-l-4 border-l-[#166534] bg-white text-[#0F172A]',
      info: 'border-l-4 border-l-[#007BA7] bg-white text-[#0F172A]',
      warning: 'border-l-4 border-l-[#FFBF00] bg-white text-[#0F172A]',
      error: 'border-l-4 border-l-[#991B1B] bg-white text-[#0F172A]',
    };

    const toast = document.createElement('div');
    toast.className = `pointer-events-auto flex items-start gap-3 p-3.5 rounded-lg border border-[#E2E8F0] shadow-md transition-all duration-300 translate-y-2 opacity-0 ${colorMap[type] || colorMap.success}`;
    toast.innerHTML = `
      <div class="flex-1 text-sm font-medium leading-snug">${message}</div>
      <button type="button" class="text-[#64748B] hover:text-[#0F172A] text-xs font-semibold" aria-label="Tutup">✕</button>
    `;

    const closeBtn = toast.querySelector('button');
    closeBtn.addEventListener('click', () => toast.remove());
    container.appendChild(toast);

    requestAnimationFrame(() => {
      toast.classList.remove('translate-y-2', 'opacity-0');
    });

    setTimeout(() => {
      toast.classList.add('opacity-0', 'translate-y-2');
      setTimeout(() => toast.remove(), 300);
    }, 3600);
  }

  function openPreviewModal(title, description) {
    let modal = document.getElementById('preview-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'preview-modal';
      modal.className = 'fixed inset-0 z-50 hidden items-center justify-center bg-slate-900/40 p-4';
      modal.innerHTML = `
        <div class="bg-white border border-[#E2E8F0] rounded-xl shadow-lg max-w-md w-full p-6">
          <div class="flex items-start justify-between gap-4 mb-3">
            <h3 id="preview-modal-title" class="text-base font-bold text-[#0F172A]"></h3>
            <button type="button" id="preview-modal-close" class="text-[#64748B] hover:text-[#0F172A] text-sm font-semibold">✕</button>
          </div>
          <p id="preview-modal-desc" class="text-sm text-[#64748B] leading-relaxed mb-5"></p>
          <div class="flex justify-end">
            <button type="button" id="preview-modal-ok" class="px-4 py-2 rounded-lg bg-[#1D3E7A] hover:bg-[#007BA7] text-white text-sm font-semibold transition-colors">Mengerti</button>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
      const close = () => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      };
      modal.querySelector('#preview-modal-close').addEventListener('click', close);
      modal.querySelector('#preview-modal-ok').addEventListener('click', close);
      modal.addEventListener('click', (e) => {
        if (e.target === modal) close();
      });
    }
    modal.querySelector('#preview-modal-title').textContent = title;
    modal.querySelector('#preview-modal-desc').textContent = description;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }

  // =========================================================================
  // 4. MASTER LAYOUT (SIDEBAR, TOPBAR, NOTIFICATIONS, ROLE ADAPTATION)
  // =========================================================================
  function applyRoleToPage(role) {
    const profile = ROLE_PROFILES[role] || ROLE_PROFILES.pelapor;

    // Topbar user info
    const userNameEl = document.getElementById('topbar-user-name');
    const userSubEl = document.getElementById('topbar-user-subtitle');
    const userAvatarEl = document.getElementById('topbar-user-initials');
    if (userNameEl) userNameEl.textContent = profile.name;
    if (userSubEl) userSubEl.textContent = profile.subtitle;
    if (userAvatarEl) userAvatarEl.textContent = profile.initials;

    // Sidebar role-based links
    const navBuatLaporan = document.getElementById('nav-buat-laporan');
    const navDaftarLabel = document.getElementById('nav-daftar-label');
    const superadminSection = document.getElementById('sidebar-superadmin-section');

    if (navBuatLaporan) {
      navBuatLaporan.classList.toggle('hidden', role !== 'pelapor');
    }
    if (navDaftarLabel) {
      navDaftarLabel.textContent =
        role === 'pelapor'
          ? 'Riwayat Laporan'
          : role === 'petugas'
          ? 'Antrean Laporan'
          : 'Seluruh Laporan';
    }
    if (superadminSection) {
      superadminSection.classList.toggle('hidden', role !== 'superadmin');
    }

    // Notifications dropdown
    const notifList = document.getElementById('notif-list');
    const notifBadge = document.getElementById('notif-badge');
    const items = NOTIFICATIONS_BY_ROLE[role] || [];
    const unreadCount = items.filter((n) => n.unread).length;

    if (notifBadge) {
      notifBadge.textContent = unreadCount;
      notifBadge.classList.toggle('hidden', unreadCount === 0);
    }
    if (notifList) {
      notifList.innerHTML = items
        .map(
          (n) => `
        <a href="${n.href}" class="block px-4 py-3 hover:bg-[#F8F8F8] border-b border-[#E2E8F0] last:border-b-0 transition-colors">
          <div class="flex items-start justify-between gap-2">
            <p class="text-xs font-semibold text-[#0F172A]">${n.title}</p>
            ${n.unread ? '<span class="w-2 h-2 rounded-full bg-[#FFBF00] shrink-0 mt-1"></span>' : ''}
          </div>
          <p class="text-xs text-[#64748B] mt-0.5 line-clamp-2">${n.desc}</p>
          <p class="text-[11px] text-[#64748B] mt-1">${n.time}</p>
        </a>
      `
        )
        .join('');
    }

    // Page-specific callback
    if (typeof window.onCampusRoleChange === 'function') {
      window.onCampusRoleChange(role, profile);
    }

    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function initLayout() {
    // Mobile sidebar drawer
    const sidebar = document.getElementById('app-sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    const openBtn = document.getElementById('mobile-menu-btn');
    const closeBtn = document.getElementById('sidebar-close-btn');

    function toggleDrawer(open) {
      if (!sidebar || !overlay) return;
      if (open) {
        sidebar.classList.remove('-translate-x-full');
        overlay.classList.remove('hidden');
      } else {
        sidebar.classList.add('-translate-x-full');
        overlay.classList.add('hidden');
      }
    }

    if (openBtn) openBtn.addEventListener('click', () => toggleDrawer(true));
    if (closeBtn) closeBtn.addEventListener('click', () => toggleDrawer(false));
    if (overlay) overlay.addEventListener('click', () => toggleDrawer(false));

    // Notification dropdown
    const notifBtn = document.getElementById('notif-btn');
    const notifDropdown = document.getElementById('notif-dropdown');
    if (notifBtn && notifDropdown) {
      notifBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        notifDropdown.classList.toggle('hidden');
      });
      document.addEventListener('click', (e) => {
        if (!notifDropdown.contains(e.target) && !notifBtn.contains(e.target)) {
          notifDropdown.classList.add('hidden');
        }
      });
    }

    // Superadmin preview menu buttons
    const btnKelolaAkun = document.getElementById('nav-kelola-akun');
    const btnMasterFasilitas = document.getElementById('nav-master-fasilitas');
    if (btnKelolaAkun) {
      btnKelolaAkun.addEventListener('click', (e) => {
        e.preventDefault();
        openPreviewModal(
          'Kelola Akun Pengguna (Pratinjau Modul)',
          'Modul ini digunakan Superadmin untuk mengelola akun Mahasiswa, Dosen, Tenaga Kependidikan, dan Petugas Sarpras UPI Kampus di Cibiru. Pada versi produksi Laravel, menu ini terhubung ke tabel users & roles.'
        );
      });
    }
    if (btnMasterFasilitas) {
      btnMasterFasilitas.addEventListener('click', (e) => {
        e.preventDefault();
        openPreviewModal(
          'Master Data Fasilitas & Gedung (Pratinjau Modul)',
          'Modul ini digunakan Superadmin untuk menambah/mengubah daftar Gedung, Ruangan, Kategori, dan Item Fasilitas (seperti Proyektor Epson EB-X500, AC Split Daikin 2PK, dll) sebagai acuan form pelaporan.'
        );
      });
    }

    if (typeof initDemoRoleSwitcher === 'function') {
      initDemoRoleSwitcher();
    }
    applyRoleToPage(getActiveRole());
  }

  // Expose public API
  window.SmartCampus = {
    ROLE_PROFILES,
    FACILITY_CATEGORIES,
    CAMPUS_LOCATIONS,
    getTickets,
    saveTickets,
    getActiveRole,
    renderStatusBadge,
    renderPriorityBadge,
    showToast,
    openPreviewModal,
    initLayout,
  };
})();
