(() => {
  const token = () => document.querySelector('meta[name="riven-token"]')?.content || '';

  async function coopApi(path, method = 'GET', body = null) {
    const opts = {
      method,
      headers: { 'X-Riven-Token': token() }
    };
    if (body !== null) {
      opts.headers['Content-Type'] = 'application/json';
      opts.body = JSON.stringify(body);
    }
    const res = await fetch('/api/' + path, opts);
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || 'İşlem başarısız');
    return data;
  }

  function el(tag, attrs = {}, ...children) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === 'class') n.className = v;
      else if (k.startsWith('on') && typeof v === 'function') n.addEventListener(k.slice(2).toLowerCase(), v);
      else if (v !== null && v !== undefined && v !== false) n.setAttribute(k, v === true ? '' : String(v));
    }
    for (const c of children) {
      if (c === null || c === undefined || c === false) continue;
      n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    }
    return n;
  }

  let state = null;
  let lastInviteCode = '';
  let statusMsg = '';
  let statusErr = false;

  const fabDot = el('span', { class: 'corbel-coop-dot' });
  const fab = el('button', { class: 'corbel-coop-fab', type: 'button' }, fabDot, 'Dünya paylaşımı');
  const overlay = el('div', { class: 'corbel-coop-overlay', hidden: true });
  const bodyEl = el('div', { class: 'corbel-coop-body' });
  const closeBtn = el('button', { class: 'corbel-coop-btn', type: 'button', onclick: () => { overlay.hidden = true; } }, 'Kapat');
  const modal = el('div', { class: 'corbel-coop-modal' },
    el('div', { class: 'corbel-coop-head' },
      el('h2', {}, 'Dünya paylaşımı · Deneysel'),
      el('div', { class: 'corbel-coop-row' },
        el('button', { class: 'corbel-coop-btn', type: 'button', onclick: refresh }, 'Yenile'),
        closeBtn)),
    bodyEl
  );
  overlay.appendChild(modal);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) overlay.hidden = true; });
  fab.addEventListener('click', () => { overlay.hidden = false; refresh(); });

  function setMsg(msg, isErr = false) {
    statusMsg = msg;
    statusErr = isErr;
    render();
  }

  async function refresh() {
    try {
      state = await coopApi('coop/state');
      fabDot.className = 'corbel-coop-dot' + ((state.share || state.join) ? ' live' : '');
      render();
    } catch (e) {
      setMsg(e.message, true);
    }
  }

  function formatExp(ts) {
    const rem = Math.max(0, ts - Math.floor(Date.now() / 1000));
    const m = Math.floor(rem / 60);
    const s = rem % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  function render() {
    if (!state) return;
    bodyEl.innerHTML = '';

    if (statusMsg) {
      bodyEl.appendChild(el('div', { class: 'corbel-coop-toast' + (statusErr ? ' err' : '') }, statusMsg));
    }

    const legacy = el('details', {class:'corbel-coop-card'},
      el('summary', {}, 'Eski yerel liste ve davetler'),
      el('p', {}, 'Bu kayıtlar yalnızca bu cihazda tutulur. Together arkadaşlarıyla eşitlenmez.'));
    // 1. Privacy & Firebase status strip
    const presenceChk = el('input', { type: 'checkbox' });
    presenceChk.checked = !!state.presence_enabled;
    presenceChk.addEventListener('change', async () => {
      try {
        state = await coopApi('coop/presence', 'POST', { enabled: presenceChk.checked });
        setMsg(presenceChk.checked ? 'Çevrimiçi durum paylaşımı açıldı.' : 'Çevrimiçi durum paylaşımı kapatıldı.');
      } catch (e) { setMsg(e.message, true); }
    });
    legacy.appendChild(el('div', { class: 'corbel-coop-card' },
      el('div', { class: 'corbel-coop-row', style: 'justify-content:space-between' },
        el('div', { class: 'corbel-coop-row' },
          el('strong', { style: 'font-size:13px' }, `Sen: ${state.self?.name || 'Player'}`),
          el('span', { class: 'corbel-coop-badge ' + (state.firebase_configured ? '' : 'off') },
            state.firebase_configured ? 'Firebase Yapılandırıldı' : 'Yerel MVP Modu')),
        el('label', { class: 'corbel-coop-row', style: 'font-size:12px;cursor:pointer' },
          presenceChk, 'Çevrimiçi durumumu paylaş (isteğe bağlı)'))));



    // 2. Friends & Requests card
    const friendInput = el('input', { class: 'corbel-coop-input', placeholder: 'Arkadaş kullanıcı adı', maxlength: '16' });
    const addReqBtn = el('button', {
      class: 'corbel-coop-btn primary',
      type: 'button',
      onclick: async () => {
        const name = friendInput.value.trim();
        if (!name) return;
        try {
          state = await coopApi('coop/friends/request', 'POST', { name });
          friendInput.value = '';
          setMsg(`${name} kullanıcısına arkadaşlık isteği gönderildi.`);
        } catch (e) { setMsg(e.message, true); }
      }
    }, 'İstek Gönder');

    const friendsCard = el('div', { class: 'corbel-coop-card' },
      el('h3', {}, 'ARKADAŞLAR VE İSTEKLER'),
      el('div', { class: 'corbel-coop-row' }, friendInput, addReqBtn)
    );

    const pendingReqs = (state.requests || []).filter((r) => r.status === 'pending');
    if (pendingReqs.length) {
      friendsCard.appendChild(el('p', { class: 'corbel-coop-muted' }, 'Bekleyen İstekler:'));
      for (const r of pendingReqs) {
        const label = r.direction === 'incoming' ? `${r.from_name} (Gelen)` : `${r.to_name} (Giden)`;
        friendsCard.appendChild(el('div', { class: 'corbel-coop-item' },
          el('span', {}, label),
          el('div', { class: 'corbel-coop-row' },
            el('button', {
              class: 'corbel-coop-btn primary',
              type: 'button',
              onclick: async () => {
                try {
                  state = await coopApi('coop/friends/respond', 'POST', { id: r.id, accept: true });
                  setMsg('Arkadaşlık isteği kabul edildi.');
                } catch (e) { setMsg(e.message, true); }
              }
            }, 'Kabul Et'),
            el('button', {
              class: 'corbel-coop-btn danger',
              type: 'button',
              onclick: async () => {
                try {
                  state = await coopApi('coop/friends/respond', 'POST', { id: r.id, accept: false });
                  setMsg('İstek reddedildi.');
                } catch (e) { setMsg(e.message, true); }
              }
            }, 'Reddet'))));
      }
    }

    if ((state.friends || []).length) {
      for (const f of state.friends) {
        friendsCard.appendChild(el('div', { class: 'corbel-coop-item' },
          el('div', { class: 'corbel-coop-row' },
            el('span', { class: 'corbel-coop-dot' + (f.online ? ' live' : '') }),
            el('strong', {}, f.name),
            el('span', { class: 'corbel-coop-muted' }, f.online ? (f.sharing_world ? `Paylaşıyor: ${f.sharing_world}` : 'Çevrimiçi') : 'Çevrimdışı')),
          el('div', { class: 'corbel-coop-row' },
            state.share ? el('button', {
              class: 'corbel-coop-btn primary',
              type: 'button',
              onclick: async () => {
                try {
                  const inv = await coopApi('coop/invite/create', 'POST', { to_uid: f.uid, to_name: f.name, ttl_secs: 600, max_uses: 1 });
                  lastInviteCode = inv.join_code || '';
                  state = await coopApi('coop/state');
                  setMsg(`${f.name} için 10 dakikalık şifreli davet oluşturuldu.`);
                } catch (e) { setMsg(e.message, true); }
              }
            }, 'Davet Et') : null,
            el('button', {
              class: 'corbel-coop-btn danger',
              type: 'button',
              onclick: async () => {
                try {
                  state = await coopApi('coop/friends/remove', 'POST', { uid: f.uid });
                  setMsg(`${f.name} kaldırıldı.`);
                } catch (e) { setMsg(e.message, true); }
              }
            }, 'Sil'))));
      }
    } else {
      friendsCard.appendChild(el('p', { class: 'corbel-coop-muted' }, 'Henüz arkadaşın yok. Yukarıdan istek gönderebilirsin.'));
    }

    legacy.appendChild(friendsCard);
    bodyEl.appendChild(legacy);
    // 3. Share World (Host) Card
    const shareCard = el('div', { class: 'corbel-coop-card' }, el('h3', {}, 'DÜNYAYI PAYLAŞ (P2P HOST)'));
    if (state.share) {
      shareCard.appendChild(el('div', { class: 'corbel-coop-item' },
        el('div', {},
          el('strong', {}, `${state.share.world_name} (${state.share.room_code || 'CORBEL'})`),
          el('div', { class: 'corbel-coop-muted' },
            `Bağlantı: ${state.share.nat_mode === 'relay' ? 'Relay Aktif (Farklı ağlar hazır)' : state.share.nat_mode === 'stun' ? 'STUN / P2P Hazır' : 'Yerel Ağ'} · Bağlı: ${state.share.active_peers}`)),
        el('button', {
          class: 'corbel-coop-btn danger',
          type: 'button',
          onclick: async () => {
            try {
              state = await coopApi('coop/share/stop', 'POST', {});
              lastInviteCode = '';
              setMsg('Dünya paylaşımı durduruldu.');
            } catch (e) { setMsg(e.message, true); }
          }
        }, 'Paylaşımı Durdur')));

      if (state.share.public_candidate) {
        shareCard.appendChild(el('p', { class: 'corbel-coop-muted' }, `STUN Adayı: ${state.share.public_candidate}`));
      }

      shareCard.appendChild(el('button', {
        class: 'corbel-coop-btn primary',
        type: 'button',
        onclick: async () => {
          try {
            const inv = await coopApi('coop/invite/create', 'POST', { to_uid: '', to_name: 'Davet Kodu', ttl_secs: 600, max_uses: 1 });
            lastInviteCode = inv.join_code || '';
            state = await coopApi('coop/state');
            setMsg('Tek kullanımlık kısa ömürlü davet kodu üretildi.');
          } catch (e) { setMsg(e.message, true); }
        }
      }, 'Tek Kullanımlık Davet Kodu Oluştur'));

      if (lastInviteCode) {
        shareCard.appendChild(el('div', { class: 'corbel-coop-code' }, lastInviteCode));
        shareCard.appendChild(el('button', {
          class: 'corbel-coop-btn',
          type: 'button',
          onclick: () => navigator.clipboard?.writeText(lastInviteCode).then(() => setMsg('Davet kodu kopyalandı.'))
        }, 'Davet Kodunu Kopyala'));
      }

      for (const inv of (state.outgoing_invites || []).slice(0, 5)) {
        shareCard.appendChild(el('div', { class: 'corbel-coop-item' },
          el('span', {}, `${inv.to_name || 'Arkadaş'} · ${inv.status} · Kalan ${formatExp(inv.expires_at)}`),
          inv.status === 'pending' ? el('button', {
            class: 'corbel-coop-btn danger',
            type: 'button',
            onclick: async () => {
              try {
                state = await coopApi('coop/invite/revoke', 'POST', { invite_id: inv.invite_id });
                setMsg('Davet iptal edildi.');
              } catch (e) { setMsg(e.message, true); }
            }
          }, 'İptal') : null));
      }
    } else {
      const worldIn = el('input', { class: 'corbel-coop-input', placeholder: 'Dünya adı', value: 'MVP Dünyası' });
      const portIn = el('input', { class: 'corbel-coop-input', placeholder: 'LAN Portu (örn. 25565)', type: 'number', value: '25565' });
      shareCard.appendChild(el('p', { class: 'corbel-coop-muted' },
        'Minecraft ESC menüsünden "Dünyayı Paylaş" butonuna basabilir veya açık bir LAN portunu buradan şifreli P2P tüneline bağlayabilirsin.'));
      shareCard.appendChild(el('div', { class: 'corbel-coop-row' }, worldIn, portIn));
      shareCard.appendChild(el('button', {
        class: 'corbel-coop-btn primary',
        type: 'button',
        onclick: async () => {
          try {
            await coopApi('coop/share/start', 'POST', {
              world_name: worldIn.value.trim(),
              lan_port: Number(portIn.value),
              mc_version: '26.1.2',
              stun: true
            });
            state = await coopApi('coop/state');
            setMsg('Dünya güvenli P2P tüneli üzerinden paylaşıma açıldı.');
          } catch (e) { setMsg(e.message, true); }
        }
      }, 'Paylaşımı Başlat'));
    }

    bodyEl.appendChild(shareCard);

    // 4. Join World (Guest) Card
    const joinCard = el('div', { class: 'corbel-coop-card' }, el('h3', {}, 'DÜNYAYA KATIL (ŞİFRELİ TÜNEL)'));
    if (state.join) {
      const details = el('details', { style: 'margin-top:4px' },
        el('summary', { class: 'corbel-coop-muted', style: 'cursor:pointer' }, 'Teknik bağlantı detayı'),
        el('div', { class: 'corbel-coop-muted', style: 'margin-top:4px' }, `Minecraft yerel köprüsü: ${state.join.local_addr}`));
      joinCard.appendChild(el('div', { class: 'corbel-coop-item' },
        el('div', {},
          el('strong', {}, state.join.friendly_label || `${state.join.world_name || 'Dünya'} · Şifreli Tünel Hazır`),
          el('div', { class: 'corbel-coop-muted' },
            state.join.room_code ? `Oda Kodu: ${state.join.room_code} · Oyun içi otomatik tünel çalışıyor` : 'Şifreli tünel aktif — Hamachi veya port açma gerekmez'),
          details),
        el('div', { class: 'corbel-coop-row' },
          el('button', {
            class: 'corbel-coop-btn primary',
            type: 'button',
            onclick: () => navigator.clipboard?.writeText(state.join.local_addr).then(() => setMsg('Bağlantı adresi kopyalandı. Minecraft Çok Oyunculu bölümüne yapıştırabilirsin.'))
          }, 'Kopyala'),
          el('button', {
            class: 'corbel-coop-btn danger',
            type: 'button',
            onclick: async () => {
              try {
                state = await coopApi('coop/leave', 'POST', {});
                setMsg('Dünya bağlantısı kapatıldı.');
              } catch (e) { setMsg(e.message, true); }
            }
          }, 'Ayrıl'))));
    } else {
      const codeIn = el('input', { class: 'corbel-coop-input', placeholder: 'Arkadaşının gönderdiği davet kodunu yapıştır' });
      joinCard.appendChild(el('div', { class: 'corbel-coop-row' },
        codeIn,
        el('button', {
          class: 'corbel-coop-btn primary',
          type: 'button',
          onclick: async () => {
            try {
              const res = await coopApi('coop/join', 'POST', { join_code: codeIn.value.trim() });
              state = await coopApi('coop/state');
              setMsg(`${res.friendly_label || 'Şifreli tünel'} hazır! Artık arkadaşının dünyasına katılabilirsin.`);
            } catch (e) { setMsg(e.message, true); }
          }
        }, 'Kabul Et & Katıl')));
    }
    bodyEl.appendChild(joinCard);

    // 5. Relay fallback config
    const relayUrl = el('input', { class: 'corbel-coop-input', placeholder: 'sunucu-ip:45100 (Türkiye ↔ Almanya için)', value: state.relay?.url || '' });
    const relayEn = el('input', { type: 'checkbox' });
    relayEn.checked = !!state.relay?.enabled;
    bodyEl.appendChild(el('div', { class: 'corbel-coop-card' },
      el('h3', {}, 'NAT GEÇİŞİ & RELAY YEDEĞİ'),
      el('p', { class: 'corbel-coop-muted' },
        'Doğrudan P2P / STUN bağlantısı simetrik NAT arkasında başarısız olursa isteğe bağlı relay sunucusu kullanılır. Yerel MVP için ücretli sunucu gerekmez.'),
      el('div', { class: 'corbel-coop-row' },
        el('label', { class: 'corbel-coop-row', style: 'font-size:12px' }, relayEn, 'Aktif'),
        relayUrl,
        el('button', {
          class: 'corbel-coop-btn',
          type: 'button',
          onclick: async () => {
            try {
              state = await coopApi('coop/relay', 'POST', { enabled: relayEn.checked, url: relayUrl.value.trim(), fallback_only: true });
              setMsg('Relay ayarları kaydedildi.');
            } catch (e) { setMsg(e.message, true); }
          }
        }, 'Kaydet'))));
  }

  window.addEventListener('DOMContentLoaded', () => {
    document.body.appendChild(fab);
    document.body.appendChild(overlay);
  });
})();
