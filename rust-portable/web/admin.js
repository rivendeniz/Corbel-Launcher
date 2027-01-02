/* Yönetici Paneli — sadece yöneticiye özel (Ctrl+Shift+A veya sürüm etiketine 5x tıkla) */
(function () {
  let adminToken = '';
  let filterMode = 'all';
  let searchQuery = '';
  let verClicks = 0;
  let verTimer = null;

  function presenceNotice(summary, cfg = {}) {
    if (summary.source !== 'local') return '';
    const url = (cfg.telemetry_url || '').trim();
    if (!url) return 'Yalnızca yerel kayıtlar gösteriliyor. Uzak bağlantı için Ayarlar bölümünde paylaşım seçiliyken HTTPS adresini kaydettiğinde bağlantı otomatik başlar.';
    if (summary.remote_error?.includes('presence-admin.key')) return 'Uzak kayıtlar için bu Windows hesabının yönetici anahtarı gerekiyor. Yerel kayıtlar gösteriliyor.';
    if (!(cfg.sharing_requested ?? cfg.telemetry_enabled)) return 'Sunucu adresi kayıtlı. Bu cihazda paylaşım kapalı olduğu için yalnızca yerel kayıtlar gösteriliyor. Ayarlar → Uzak durum paylaşımı seçeneğini açıp kaydet.';
    if (!/^https:\/\//i.test(url)) return 'Sunucu adresi geçersiz. Ayarlar bölümünde HTTPS adresini kontrol et.';
    const error = summary.remote_error || '';
    if (error.includes('presence-admin.key')) return 'Firebase kayıtlarını okumak için bu Windows hesabında yönetici anahtarı gerekiyor. Yalnızca yerel kayıtlar gösteriliyor.';
    if (/\b(401|403)\b/.test(error)) return 'Sunucu okuma izni vermedi. API anahtarını ve erişim izinlerini kontrol et. Yalnızca yerel kayıtlar gösteriliyor.';
    if (/\b404\b/.test(error)) return 'Sunucu yolu bulunamadı. Kayıtlı adresi kontrol et. Yalnızca yerel kayıtlar gösteriliyor.';
    if (!error) return 'Paylaşım açık ancak bağlantı başlatılamadı. Kayıtlı adresi ve gerekiyorsa API anahtarını kontrol et.';
    return 'Uzak kayıtlar alınamadı. Bağlantıyı ve sunucu ayarlarını kontrol et. Yalnızca yerel kayıtlar gösteriliyor.';
  }

  async function adminApi(path, opts = {}) {
    const res = await fetch('/api' + path, {
      method: opts.method || 'GET',
      headers: {
        'X-Riven-Token': TOKEN,
        'X-Admin-Token': adminToken,
        'Content-Type': 'application/json',
      },
      body: opts.body ? JSON.stringify(opts.body) : undefined,
    });
    let data = {};
    try { data = await res.json(); } catch (_) {}
    if (!res.ok) {
      if (res.status === 403 && path !== '/admin/login') adminToken = '';
      throw new Error(data.error || 'Hata ' + res.status);
    }
    return data;
  }

  function fmtBytes(b) {
    if (!b || b <= 0) return '0 B';
    if (b < 1024 * 1024) return (b / 1024).toFixed(1) + ' KB';
    return (b / (1024 * 1024)).toFixed(1) + ' MB';
  }

  function fmtRelTime(iso) {
    if (!iso) return '—';
    const d = new Date(iso);
    if (isNaN(d.getTime())) return '—';
    const sec = Math.max(0, Math.floor((Date.now() - d.getTime()) / 1000));
    if (sec < 60) return `${sec} sn önce`;
    if (sec < 3600) return `${Math.floor(sec / 60)} dk önce`;
    if (sec < 86400) return `${Math.floor(sec / 3600)} sa önce`;
    return d.toLocaleDateString('tr-TR');
  }

  function openLoginModal() {
    if (adminToken) { if (location.hash === '#/admin') route(); else location.hash = '#/admin'; return; }
    const inp = h('input', { class: 'input', type: 'password', placeholder: 'Yönetici PIN / Şifre', autofocus: true });
    const doLogin = async (close) => {
      try {
        const res = await adminApi('/admin/login', { method: 'POST', body: { pin: inp.value } });
        adminToken = res.admin_token || '';
        if (close) close();
        toast('Yönetici paneli açıldı');
        if (location.hash === '#/admin') route();
        else location.hash = '#/admin';
      } catch (e) {
        toast(e.message, 'error');
      }
    };
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') doLogin(() => { const m = document.querySelector('#modal-root .modal-bg'); if (m) m.remove(); }); });
    openModal('Yönetici Girişi', h('div', { class: 'form-col' },
      h('p', { class: 'muted', style: 'margin:0;font-size:13px' }, 'Bu alan yalnızca launcher yöneticisine özeldir.'),
      h('label', { class: 'lbl' }, 'Yönetici Şifresi / PIN', inp)
    ), [
      { label: 'Vazgeç', fn: (c) => c() },
      { label: 'Giriş Yap', cls: 'primary', fn: (c) => doLogin(c) }
    ]);
    setTimeout(() => inp.focus(), 60);
  }

  function openSettingsModal(cfg) {
    const repoInp = h('input', { class: 'input', value: cfg.stats_repo || '', placeholder: 'ornek/Corbel-Launcher' });
    const ghTokInp = h('input', { class: 'input', type: 'password', placeholder: cfg.has_github_token ? 'Kayıtlı (değiştirmek için yaz)' : 'Opsiyonel GitHub PAT' });
    const share = h("input", { type: "checkbox" });
    share.checked = cfg.sharing_requested ?? cfg.telemetry_enabled ?? true;
    const telUrlInp = h('input', { class: 'input', value: cfg.telemetry_url || '', placeholder: 'https://...supabase.co/rest/v1/corbel_presence' });
    const telKeyInp = h('input', { class: 'input', type: 'password', placeholder: cfg.has_telemetry_key ? 'Kayıtlı (değiştirmek için yaz)' : 'Supabase / Firebase / API Key' });

    const oldPin = h('input', { class: 'input', type: 'password', placeholder: 'Mevcut PIN' });
    const newPin = h('input', { class: 'input', type: 'password', placeholder: 'Yeni PIN (en az 4 karakter)' });

    const guideSql = `-- Supabase'de ücretsiz tablo oluşturmak için SQL Editor'de çalıştır:\ncreate table if not exists corbel_presence (\n  client_id text primary key,\n  username text,\n  account_type text,\n  version text,\n  mc_running boolean,\n  status text,\n  os text,\n  last_seen timestamptz\n);\n-- Telemetry URL: https://<PROJE>.supabase.co/rest/v1/corbel_presence\n-- Telemetry Key: Supabase anon public key`;

    openModal('Admin Paneli Ayarları', h('div', { class: 'form-col' },
      h('label', { class: 'lbl' }, 'GitHub İstatistik Reposu (owner/repo)', repoInp),
      h('label', { class: 'lbl' }, 'GitHub Token (opsiyonel, rate-limit için)', ghTokInp),
      h('label', { class: 'lbl' }, share, ' Uzak durum paylaşımı · Adres boşsa Corbel Firebase kullanılır. Kullanıcı adımı, istemci kimliğimi, hesap türümü, işletim sistemimi, sürümümü ve oyun durumumu aşağıdaki sunucuyla paylaş'),
      h('label', { class: 'lbl' }, 'Uzak Telemetry URL (Supabase / Firebase / REST)', telUrlInp),
      h('label', { class: 'lbl' }, 'Telemetry API Key', telKeyInp),
      h('details', {},
        h('summary', { style: 'cursor:pointer;font-size:12px;color:#67e8f9' }, 'Çoklu kullanıcı canlı takip kurulum rehberi (Supabase)'),
        h('pre', { class: 'admin-guide' }, guideSql)
      ),
      h('hr', { style: 'border-color:rgba(255,255,255,.08);width:100%' }),
      h('label', { class: 'lbl' }, 'PIN Değiştir — Mevcut PIN', oldPin),
      h('label', { class: 'lbl' }, 'Yeni PIN', newPin)
    ), [
      { label: 'Kapat', fn: (c) => c() },
      { label: 'Kaydet', cls: 'primary', fn: async (c) => {
        try {
          await adminApi('/admin/config', {
            method: 'POST',
            body: {
              stats_repo: repoInp.value.trim(),
              github_token: ghTokInp.value ? ghTokInp.value : '__KEEP__',
              telemetry_enabled: share.checked,
              telemetry_url: telUrlInp.value.trim(),
              telemetry_key: telKeyInp.value ? telKeyInp.value : '__KEEP__',
            }
          });
          if (newPin.value.trim()) {
            await adminApi('/admin/pin', {
              method: 'POST',
              body: { old_pin: oldPin.value, new_pin: newPin.value.trim() }
            });
          }
          c();
          toast('Admin ayarları kaydedildi');
          route();
        } catch (e) {
          toast(e.message, 'error');
        }
      } }
    ]);
  }

  function renderUsers(users) {
    const q = searchQuery.trim().toLowerCase();
    const list = users.filter((u) => {
      if (filterMode === 'online' && !u.online) return false;
      if (filterMode === 'offline' && u.online) return false;
      if (filterMode === 'microsoft' && u.account_type !== 'microsoft') return false;
      if (filterMode === 'cracked' && u.account_type !== 'cracked') return false;
      if (q && !(u.username || '').toLowerCase().includes(q) && !(u.client_id || '').toLowerCase().includes(q)) return false;
      return true;
    });

    if (!list.length) {
      return h('div', { class: 'muted', style: 'padding:16px;text-align:center' }, 'Eşleşen kullanıcı bulunamadı.');
    }

    return h('div', { class: 'admin-table-wrap' },
      h('table', { class: 'admin-table' },
        h('thead', {}, h('tr', {},
          h('th', {}, 'Kullanıcı'),
          h('th', {}, 'Durum'),
          h('th', {}, 'Hesap Türü'),
          h('th', {}, 'Oyun'),
          h('th', {}, 'Sürüm'),
          h('th', {}, 'Sistem'),
          h('th', {}, 'Son Görülme')
        )),
        h('tbody', {}, list.map((u) => h('tr', {},
          h('td', {}, h('strong', {}, u.username || 'Player'), h('div', { class: 'muted', style: 'font-size:11px' }, u.client_id || '')),
          h('td', {}, h('span', { class: 'st-dot ' + (u.online ? 'on' : 'off') }, u.online ? 'Aktif' : 'Çevrimdışı')),
          h('td', {}, h('span', { class: 'acct-tag ' + (u.account_type === 'microsoft' ? 'ms' : 'cracked') },
            u.account_type === 'microsoft' ? 'Microsoft' : 'Crackli (Offline)')),
          h('td', {}, u.mc_running ? h('span', { style: 'color:#4ade80;font-weight:600' }, 'Minecraft Açık') : h('span', { class: 'muted' }, 'Beklemede')),
          h('td', {}, 'v' + (u.version || '2.7.5')),
          h('td', {}, u.os || 'Windows'),
          h('td', { class: 'muted' }, fmtRelTime(u.last_seen))
        )))
      )
    );
  }

  function renderGithub(gh) {
    if (!gh.ok) {
      return h('div', { class: 'notice' }, `GitHub verisi alınamadı (${gh.repo}): ${gh.error || 'Bağlantı hatası'}`);
    }
    const maxDl = Math.max(1, ...(gh.releases || []).map(r => r.downloads || 0));
    return h('div', { style: 'display:flex;flex-direction:column;gap:12px' },
      h('div', { class: 'gh-repo-bar' },
        h('span', { class: 'gh-stat' }, `Repo: ${gh.repo}`),
        h('span', { class: 'gh-stat' }, `Toplam İndirme: ${(gh.total_downloads || 0).toLocaleString('tr-TR')}`),
        h('span', { class: 'gh-stat' }, `Yıldız: ${gh.stars || 0}`),
        h('span', { class: 'gh-stat' }, `Fork: ${gh.forks || 0}`),
        h('span', { class: 'gh-stat' }, `Açık Issue: ${gh.open_issues || 0}`),
        h('span', { class: 'gh-stat' }, `Sürüm Sayısı: ${gh.release_count || 0}`)
      ),
      ...(gh.releases || []).map((rel) => {
        const pct = Math.round(((rel.downloads || 0) / maxDl) * 100);
        return h('div', { class: 'gh-rel' },
          h('div', { class: 'gh-rel-head' },
            h('div', {},
              h('span', { class: 'gh-rel-tag' }, rel.tag_name || rel.name),
              rel.prerelease ? h('span', { class: 'admin-badge warn', style: 'margin-left:8px' }, 'Ön Sürüm') : null
            ),
            h('div', { class: 'gh-rel-meta' },
              `${(rel.downloads || 0).toLocaleString('tr-TR')} indirme · ${rel.published_at ? new Date(rel.published_at).toLocaleDateString('tr-TR') : ''}`
            )
          ),
          h('div', { class: 'gh-bar' }, h('i', { style: `width:${pct}%` })),
          ...(rel.assets || []).map((a) => h('div', { class: 'gh-asset' },
            h('span', {}, a.name),
            h('span', { class: 'muted' }, fmtBytes(a.size)),
            h('strong', {}, `${(a.download_count || 0).toLocaleString('tr-TR')} indirme`)
          ))
        );
      })
    );
  }

  async function page() {
    if (!adminToken) {
      const inp = h('input', { class: 'input', type: 'password', placeholder: 'Yönetici PIN / Şifre' });
      const unlock = async () => {
        try {
          const res = await adminApi('/admin/login', { method: 'POST', body: { pin: inp.value } });
          adminToken = res.admin_token || '';
          toast('Yönetici paneli açıldı');
          route();
        } catch (e) { toast(e.message, 'error'); }
      };
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') unlock(); });
      return h('div', { class: 'panel admin-lock-card' },
        h('h2', { style: 'margin-top:0' }, 'Yönetici Paneli'),
        h('p', { class: 'muted' }, 'Bu panel yalnızca yönetici içindir. Devam etmek için PIN girin.'),
        h('div', { class: 'form-col', style: 'margin-top:14px' },
          inp,
          h('button', { class: 'btn primary', onclick: unlock }, 'Kilidi Aç')
        )
      );
    }

    let data;
    try {
      data = await adminApi('/admin/dashboard?github=0');
    } catch (error) {
      if (!adminToken) return page();
      return h('div', { class: 'card' }, h('p', {}, error.message),
        h('button', { class: 'btn', onclick: () => route() }, 'Tekrar dene'));
    }
    const s = data.summary || {};
    const repo = data.config?.stats_repo || 'rivendeniz/Corbel-Launcher';
    const stamp = h('span', { class: 'muted', style: 'font-size:12px' });
    let loading = false, githubLoading = false;
    const count = h('span', { class: 'val' }, '…');
    const detail = h('span', { class: 'sub' }, repo);
    const releases = h('div', {}, 'GitHub verileri yükleniyor…');
    async function refreshGithub(force = false) {
      if (githubLoading) return;
      githubLoading = true;
      try {
        const gh = await adminApi('/admin/github' + (force ? '?force=1' : ''));
        count.textContent = gh.ok ? gh.total_downloads.toLocaleString('tr-TR') : '—';
        detail.textContent = gh.ok ? (gh.latest_tag || repo) : 'Veri alınamadı';
        releases.replaceChildren(renderGithub(gh));
      } catch (error) {
        detail.textContent = 'GitHub verisi alınamadı';
        releases.replaceChildren(h('p', { class: 'muted' }, 'Bağlantıyı, GitHub erişim sınırını ve depo ayarını kontrol et.'));
        if (!adminToken && root.isConnected) route();
      } finally { githubLoading = false; }
    }

    function paint() {
      const summary = data.summary || {};
      const ms = summary.total_users ? Math.round(100 * summary.microsoft_users / summary.total_users) : 0;
      const values = [
        ['online', summary.online_users, `Toplam ${summary.total_users || 0} kayıtlı`],
        ['offline', summary.offline_users, 'Son 90 sn pasif'],
        ['ms', summary.microsoft_users, `%${ms} oran`],
        ['cracked', summary.cracked_users, `%${summary.total_users ? 100 - ms : 0} oran`]
      ];
      for (const [key, value, caption] of values) {
        const card = root.querySelector('.admin-kpi.' + key);
        card.querySelector('.val').textContent = value || 0;
        card.querySelector('.sub').textContent = caption;
      }
      const notice = root.querySelector('.presence-notice');
      notice.textContent = presenceNotice(summary, data.config || {});
      notice.style.display = notice.textContent ? '' : 'none';
      const box = root.querySelector('#admin-users-box');
      const left = box.firstElementChild?.scrollLeft || 0;
      box.replaceChildren(renderUsers(data.users || []));
      box.firstElementChild.scrollLeft = left;
      stamp.textContent = 'Son kontrol ' + new Date().toLocaleTimeString('tr-TR');
    }

    async function refreshUsers() {
      if (loading) return;
      loading = true;
      try {
        data = await adminApi('/admin/dashboard?github=0');
        if (root.isConnected) paint();
      } catch (error) {
        if (!root.isConnected) return;
        if (!adminToken) route();
        else stamp.textContent = 'Güncellenemedi · tekrar denenecek';
      } finally { loading = false; }
    }

    const root = h('div', { class: 'admin-wrap' },
      h('div', { class: 'admin-head' },
        h('div', { class: 'admin-head-title' },
          h('h2', {}, 'Yönetici Paneli'),
          h('span', { class: 'admin-badge' }, `v${s.launcher_version || '3.0.0'} · Sürüm denetimi ${s.auto_update_enabled ? 'Aktif' : 'Kapalı'}`)
        ),
        h('div', { class: 'admin-actions' },
          stamp,
          h('button', { class: 'btn', onclick: () => { refreshUsers(); refreshGithub(true); } }, 'Yenile'),
          h('button', { class: 'btn', onclick: () => openSettingsModal(data.config || {}) }, 'Ayarlar'),
          h('button', { class: 'btn', onclick: async () => { await adminApi('/admin/logout', { method: 'POST' }); adminToken = ''; location.hash = '#/home'; toast('Admin oturumu kilitlendi'); } }, 'Kilitle')
        )
      ),

      data.config && data.config.is_default_pin
        ? h('div', { class: 'notice' }, 'Güvenlik: Varsayılan yönetici şifresi aktif. "Ayarlar" bölümünden kendi şifreni belirlemen önerilir.')
        : null,

      h('div', { class: 'notice presence-notice' }),
      h('div', { class: 'admin-kpis' },
        [['online', 'Aktif (Online)'], ['offline', 'Çevrimdışı (Offline)'],
         ['ms', 'Microsoft Hesap'], ['cracked', 'Crackli Hesap']].map(([key, label]) =>
          h('div', { class: 'admin-kpi ' + key },
            h('span', { class: 'lbl' }, label),
            h('span', { class: 'val' }),
            h('span', { class: 'sub' }))),
        h('div', { class: 'admin-kpi gh' },
          h('span', { class: 'lbl' }, 'GitHub İndirme'),
          count, detail
        )
      ),

      h('section', { class: 'admin-card' },
        h('div', { class: 'admin-card-head' },
          h('h3', {}, 'Kullanıcı Durumları (Aktif / Offline & Hesap Türü)'),
          h('div', { class: 'admin-toolbar' },
            h('div', { class: 'admin-pills' },
              [
                ['all', 'Tümü'],
                ['online', 'Aktif'],
                ['offline', 'Çevrimdışı'],
                ['microsoft', 'Microsoft'],
                ['cracked', 'Crackli']
              ].map(([id, label]) => h('button', {
                class: 'admin-pill' + (filterMode === id ? ' active' : ''),
                onclick: e => {
                  filterMode = id;
                  root.querySelectorAll('.admin-pill').forEach(btn => btn.classList.toggle('active', btn === e.currentTarget));
                  root.querySelector('#admin-users-box').replaceChildren(renderUsers(data.users || []));
                }
              }, label))
            ),
            h('input', {
              class: 'input admin-search',
              placeholder: 'Kullanıcı ara…',
              value: searchQuery,
              oninput: (e) => { searchQuery = e.target.value; const wrap = document.getElementById('admin-users-box'); if (wrap) wrap.replaceChildren(renderUsers(data.users || [])); }
            })
          )
        ),
        h('div', { id: 'admin-users-box' })
      ),

      h('section', { class: 'admin-card' },
        h('div', { class: 'admin-card-head' },
          h('h3', {}, 'GitHub İndirme & Sürüm İstatistikleri'),
          h('span', { class: 'muted', style: 'font-size:12px' }, `Repo: ${repo}`)
        ),
        releases
      )
    );
    paint();
    refreshGithub();
    let nextGithub = Date.now() + 300000;
    const timer = setInterval(() => {
      if (!root.isConnected || !adminToken) { clearInterval(timer); return; }
      refreshUsers();
      if (Date.now() >= nextGithub) {
        nextGithub = Date.now() + 300000;
        refreshGithub();
      }
    }, 15000);
    return root;
  }

  // Gizli kısayollar: Ctrl+Shift+A veya sürüm etiketine 5x tıklama
  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
      e.preventDefault();
      openLoginModal();
    }
  });

  document.addEventListener('click', (e) => {
    const tag = e.target && e.target.closest ? e.target.closest('#ver-tag') : null;
    if (!tag) return;
    verClicks++;
    clearTimeout(verTimer);
    verTimer = setTimeout(() => { verClicks = 0; }, 2200);
    if (verClicks >= 5) {
      verClicks = 0;
      openLoginModal();
    }
  });

  window.AdminPanel = { page, openLoginModal };
})();
