/* ==================================================================
   Icons (minimal inline SVGs)
   ================================================================== */
const ICONS = {
  search: `<path d="M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z"/><path d="m21 21-4.35-4.35"/>`,
  plus: `<path d="M12 5v14"/><path d="M5 12h14"/>`,
  checkCircle: `<path d="M21.801 10A10 10 0 1 1 17 3.335"/><path d="m9 11 3 3L22 4"/>`,
  messageSquare: `<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>`,
  eye: `<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>`,
  moon: `<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>`,
  sun: `<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>`,
  code2: `<path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/>`,
  arrowLeft: `<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>`,
  thumbsUp: `<path d="M7 10v12"/><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2h0a3.13 3.13 0 0 1 3 3.88Z"/>`,
  send: `<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>`,
  graduationCap: `<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>`,
  user: `<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>`,
  settings: `<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>`,
  x: `<path d="M18 6 6 18"/><path d="m6 6 12 12"/>`,
  sparkles: `<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>`,
  shieldCheck: `<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>`,
  alertTriangle: `<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>`,
  refreshCw: `<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>`,
  edit3: `<path d="M12 20h9"/><path d="16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>`,
  menu: `<line x1="3" x2="21" y1="6" y2="6"/><line x1="3" x2="21" y1="12" y2="12"/><line x1="3" x2="21" y1="18" y2="18"/>`,
  calendar: `<rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/>`,
  bell: `<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>`,
  star: `<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>`,
  logIn: `<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" x2="3" y1="12" y2="12"/>`,
  logOut: `<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>`,
  userPlus: `<path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" x2="20" y1="8" y2="14"/><line x1="23" x2="17" y1="11" y2="11"/>`,
  lock: `<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>`,
  home: `<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>`,
  compass: `<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>`,
  bookOpen: `<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>`,
  info: `<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="16" y2="12"/><line x1="12" x2="12.01" y1="8" y2="8"/>`,
};

function renderIcon(iconName, { size = 16, color = "currentColor", strokeWidth = 2, extraClass = "" } = {}) {
  return `<svg class="icon ${extraClass}" xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">${ICONS[iconName] || ""}</svg>`;
}

/* ==================================================================
   Syntax highlighter
   ================================================================== */
const KEYWORDS = {
  python: ["def","return","if","elif","else","for","while","in","import","from","class","try","except","finally","with","as","pass","break","continue","and","or","not","is","None","True","False","lambda","yield","raise","self"],
  javascript: ["function","return","if","else","for","while","in","of","const","let","var","class","try","catch","finally","import","from","export","default","new","this","typeof","null","undefined","true","false","async","await","yield"],
  java: ["public","private","protected","class","static","void","int","String","double","boolean","if","else","for","while","return","new","try","catch","finally","import","package","extends","implements","this","null","true","false"],
  sql: ["SELECT","FROM","WHERE","JOIN","INNER","LEFT","RIGHT","ON","GROUP","BY","ORDER","HAVING","INSERT","INTO","VALUES","UPDATE","SET","DELETE","CREATE","TABLE","AS","AND","OR","NOT","NULL","DISTINCT","LIMIT"],
};

function escapeHtml(rawText) {
  return String(rawText || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function escapeAttr(rawAttr) {
  return String(rawAttr || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;");
}

function tokenizeLine(lineText, languageName) {
  const kw = KEYWORDS[languageName] || [];
  const commentRe = languageName === "python" ? "#.*" : languageName === "sql" ? "--.*" : "//.*";
  const kwPattern = kw.length ? `\\b(?:${kw.join("|")})\\b` : "(?!x)x";
  const flags = languageName === "sql" ? "gi" : "g";
  const combined = new RegExp(
    `(${commentRe})|('(?:[^'\\\\]|\\\\.)*'|"(?:[^"\\\\]|\\\\.)*")|(\\b\\d+(?:\\.\\d+)?\\b)|(${kwPattern})`,
    flags
  );
  const tokens = [];
  let lastIndex = 0, matchResult;
  while ((matchResult = combined.exec(lineText)) !== null) {
    if (matchResult.index > lastIndex) tokens.push({ t: lineText.slice(lastIndex, matchResult.index), k: "plain" });
    if (matchResult[1] !== undefined) tokens.push({ t: matchResult[1], k: "comment" });
    else if (matchResult[2] !== undefined) tokens.push({ t: matchResult[2], k: "string" });
    else if (matchResult[3] !== undefined) tokens.push({ t: matchResult[3], k: "number" });
    else if (matchResult[4] !== undefined) tokens.push({ t: matchResult[4], k: "keyword" });
    lastIndex = combined.lastIndex;
    if (matchResult[0].length === 0) combined.lastIndex += 1;
  }
  if (lastIndex < lineText.length) tokens.push({ t: lineText.slice(lastIndex), k: "plain" });
  return tokens;
}

function renderCodeBlock(codeText, languageName = "python", fileName = null) {
  const lines = codeText.replace(/\n$/, "").split("\n");
  const defaultName = `snippet.${languageName === "javascript" ? "js" : languageName === "python" ? "py" : languageName === "java" ? "java" : "sql"}`;
  const rows = lines.map((lineText, index) => {
    const toks = tokenizeLine(lineText, languageName).map(tok => {
      const cls = tok.k === "plain" ? "" : `tok-${tok.k}`;
      return `<span class="${cls}">${escapeHtml(tok.t)}</span>`;
    }).join("") || "&nbsp;";
    return `<tr><td class="ln">${index + 1}</td><td class="code">${toks}</td></tr>`;
  }).join("");

  return `
    <div class="codeblock">
      <div class="codeblock-bar">
        <span class="dot" style="background:#FF5F56"></span>
        <span class="dot" style="background:#FFBD2E"></span>
        <span class="dot" style="background:#27C93F"></span>
        <span class="codeblock-filename">${fileName || defaultName}</span>
        <span class="codeblock-lang">${languageName}</span>
      </div>
      <div class="codeblock-scroll">
        <table><tbody>${rows}</tbody></table>
      </div>
    </div>`;
}

/* ==================================================================
   KONEKSI DATA SUPABASE
   Semua data dibaca/ditulis lewat `db` (dibuat di supabaseClient.js).
   Audit log & notifikasi dibuat otomatis oleh trigger di database.
   ================================================================== */
const SUPPORTED_LANGS = ["python", "javascript", "java", "sql"];

const ROLE_LABELS = {
  penanya: "Mahasiswa Penanya",
  tutor: "Mahasiswa Peer Tutor",
  dosen: "Dosen Verifikasi",
  admin: "Admin Prodi",
};
const ROLE_COLORS = { penanya: "#2563EB", tutor: "#0D9488", dosen: "#EA580C", admin: "#059669" };
const LABEL_PENGESAH = { penanya: "Penanya", tutor: "Peer Tutor", dosen: "Dosen", admin: "Admin" };
const NAMA_AKUN_DIHAPUS = "Akun Dihapus";

function buatInisial(nama) {
  return String(nama || "").replace(/[^\p{L}\p{N} ]/gu, "").split(" ").filter(Boolean)
    .map(kata => kata[0]).slice(0, 2).join("").toUpperCase() || "?";
}

function formatWaktu(isoString) {
  if (!isoString) return "";
  const waktu = new Date(isoString);
  const menit = Math.floor((Date.now() - waktu.getTime()) / 60000);
  if (menit < 1) return "Baru saja";
  if (menit < 60) return `${menit} menit lalu`;
  if (menit < 1440) return `${Math.floor(menit / 60)} jam lalu`;
  if (menit < 10080) return `${Math.floor(menit / 1440)} hari lalu`;
  return waktu.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
}

const NOMINAL_TRAKTIR = [5000, 10000, 20000];

function formatRupiah(nominal) {
  return "Rp" + Number(nominal).toLocaleString("id-ID");
}

function bahasaAman(bahasa) {
  return SUPPORTED_LANGS.includes(bahasa) ? bahasa : "python";
}

function getLogCategory(log) {
  return log.category;
}

// Pesan melayang: tidak me-render ulang halaman, jadi isian formulir tidak hilang
function tampilkanError(pesan) {
  const lama = document.getElementById("toast-error");
  if (lama) lama.remove();
  const kotak = document.createElement("div");
  kotak.id = "toast-error";
  kotak.setAttribute("role", "alert");
  kotak.textContent = pesan;
  kotak.style.cssText = "position:fixed;top:18px;left:50%;transform:translateX(-50%);z-index:9999999;max-width:min(520px,92vw);background:#B91C1C;color:#fff;padding:12px 18px;border-radius:12px;font-size:13.5px;font-weight:600;line-height:1.5;box-shadow:0 10px 30px rgba(0,0,0,.35)";
  document.body.appendChild(kotak);
  setTimeout(() => kotak.remove(), 6000);
}

function pesanError(error) {
  const teks = (error && error.message) || "Terjadi kesalahan.";
  if (/failed to fetch|networkerror|load failed/i.test(teks)) return "Tidak bisa terhubung ke server. Periksa koneksi internet Anda.";
  if (/invalid login credentials/i.test(teks)) return "Email atau kata sandi salah.";
  if (/email not confirmed/i.test(teks)) return "Email belum dikonfirmasi. Buka tautan konfirmasi di email Anda.";
  if (/already registered/i.test(teks)) return "Email ini sudah terdaftar. Silakan masuk.";
  if (/rate limit/i.test(teks)) return "Terlalu banyak percobaan. Coba lagi beberapa saat lagi.";
  if (/invalid api key/i.test(teks)) return "Key Supabase di supabaseClient.js salah.";
  if (error && error.code === "42501") return "Akun Anda tidak memiliki hak untuk tindakan ini.";
  if (error && error.code === "23505") return "Data ini sudah pernah dikirim sebelumnya.";
  return teks;
}

async function ambil(query) {
  const { data, error } = await query;
  if (error) throw error;
  return data || [];
}

async function muatSemuaData() {
  const uid = appState.currentUserId;
  const [profil, pertanyaan, lanjutan, jawaban, revisi, rating, pribadi, bimbingan, notifikasi, traktiran] = await Promise.all([
    ambil(db.from("profiles").select("*").order("created_at")),
    ambil(db.from("questions").select("*").order("created_at", { ascending: false })),
    ambil(db.from("question_followups").select("*").order("created_at")),
    ambil(db.from("answers").select("*").order("created_at")),
    ambil(db.from("answer_revisions").select("*").order("created_at")),
    ambil(db.from("ratings").select("*").order("created_at")),
    uid ? ambil(db.from("profile_private").select("*")) : [],
    uid ? ambil(db.from("bimbingan").select("*").order("created_at", { ascending: false })) : [],
    uid ? ambil(db.from("notifications").select("*").order("created_at", { ascending: false }).limit(50)) : [],
    uid ? ambil(db.from("traktiran").select("*").order("created_at", { ascending: false })) : [],
  ]);

  const petaPribadi = new Map(pribadi.map(p => [p.id, p]));
  const petaProfil = new Map(profil.map(p => [p.id, p]));
  const nama = id => (petaProfil.get(id) || {}).name || NAMA_AKUN_DIHAPUS;
  const peran = id => (petaProfil.get(id) || {}).role || "penanya";

  const users = profil.map(p => {
    const rahasia = petaPribadi.get(p.id) || {};
    return {
      id: p.id, name: p.name, role: p.role, roleLabel: ROLE_LABELS[p.role], tutorStatus: p.tutor_status,
      kelas: p.kelas || "", semester: p.semester || "", bio: p.bio || "",
      nimNip: rahasia.nim_nip || "-", email: rahasia.email || "",
      avatarBg: ROLE_COLORS[p.role], avatarText: buatInisial(p.name),
    };
  });

  const questions = pertanyaan.map(q => ({
    id: q.id, title: q.title, body: q.body, tags: (q.tags || []).map(t => t.toLowerCase()),
    authorId: q.author_id, author: nama(q.author_id), authorRole: peran(q.author_id),
    createdAt: formatWaktu(q.created_at), views: q.views, status: q.status,
    code: q.code, codeLang: bahasaAman(q.code_lang),
    followups: lanjutan.filter(f => f.question_id === q.id).map(f => ({
      id: f.id, body: f.body, code: f.code, codeLang: bahasaAman(f.code_lang),
      author: nama(f.author_id), waktu: Date.parse(f.created_at), createdAt: formatWaktu(f.created_at),
    })),
    ratings: rating.filter(r => r.question_id === q.id).map(r => ({
      userId: r.user_id, userName: nama(r.user_id), answerId: r.answer_id,
      stars: r.stars, reason: r.reason, createdAt: formatWaktu(r.created_at),
    })),
    answers: jawaban.filter(a => a.question_id === q.id).map(a => ({
      id: a.id, body: a.body, code: a.code, codeLang: bahasaAman(a.code_lang),
      authorId: a.author_id, author: nama(a.author_id), authorRole: peran(a.author_id),
      isTutor: peran(a.author_id) === "tutor",
      verificationStatus: a.verification_status, isAccepted: a.is_accepted, waktu: Date.parse(a.created_at),
      acceptedBy: a.accepted_by ? `${nama(a.accepted_by)} (${LABEL_PENGESAH[peran(a.accepted_by)]})` : "",
      verifier: a.verifier_id ? nama(a.verifier_id) : null, verifiedAt: formatWaktu(a.verified_at),
      postNote: a.post_note, revisionNote: a.revision_note,
      traktiran: traktiran.filter(t => t.answer_id === a.id).map(t => ({
        dariId: t.dari_id, dari: nama(t.dari_id), nominal: t.nominal, pesan: t.pesan,
      })),
      revisions: revisi.filter(r => r.answer_id === a.id).map(r => ({
        id: r.id, body: r.body, code: r.code, codeLang: bahasaAman(r.code_lang), revisionNote: r.revision_note,
        verifier: r.verifier_id ? nama(r.verifier_id) : null, createdAt: formatWaktu(r.created_at),
      })),
    })),
  }));

  const saya = users.find(u => u.id === uid);
  const log = saya && saya.role === "admin"
    ? await ambil(db.from("audit_logs").select("*").order("created_at", { ascending: false }).limit(500))
    : [];

  if (uid !== appState.currentUserId) return; // sesi berubah saat data masih dimuat
  appState.users = users;
  appState.questions = questions;
  if (saya) appState.role = saya.role;
  appState.bimbinganList = bimbingan.map(b => ({
    id: b.id, topik: b.topik, bahasa: b.bahasa, status: b.status,
    tutorId: b.tutor_id, tutor: nama(b.tutor_id), tuteeId: b.tutee_id, tutee: nama(b.tutee_id),
    preferensiWaktu: b.preferensi_waktu, catatan: b.catatan,
    jadwal: b.jadwal || "", tempat: b.tempat || "", meetUrl: b.meet_url || "",
  }));
  appState.totalTraktiran = traktiran.filter(t => t.untuk_id === uid).reduce((jumlah, t) => jumlah + t.nominal, 0);
  appState.notifications = notifikasi.map(n => ({
    id: n.id, title: n.title, message: n.message, type: n.type, linkType: n.link_type,
    targetId: n.target_id, read: n.read, time: formatWaktu(n.created_at),
  }));
  appState.auditLogs = log.map(l => ({
    id: l.id, user: l.actor_name, role: ROLE_LABELS[l.actor_role] || l.actor_role,
    category: l.category, action: l.action, detail: l.detail, time: formatWaktu(l.created_at),
  }));
}

// Mengirim perubahan ke Supabase lalu memuat ulang data. Hasil: false jika gagal.
let sedangMengirim = false;
async function kirimKeDb(buatPermintaan) {
  if (sedangMengirim) return false;
  sedangMengirim = true;
  document.body.style.cursor = "progress";
  try {
    const { data, error } = await buatPermintaan();
    if (error) throw error;
    try {
      await muatSemuaData();
    } catch (e) {
      tampilkanError("Perubahan tersimpan, tetapi data terbaru gagal dimuat. Muat ulang halaman.");
    }
    return data || true;
  } catch (e) {
    tampilkanError(pesanError(e));
    return false;
  } finally {
    sedangMengirim = false;
    document.body.style.cursor = "";
  }
}

// Ambil data terbaru di latar belakang tanpa mengganggu yang sedang mengetik
async function segarkanData() {
  const tampilan = appState.view;
  try {
    await muatSemuaData();
  } catch (e) {
    tampilkanError(pesanError(e));
    return;
  }
  const sedangMengetik = document.activeElement && /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
  if (appState.view === tampilan && !appState.activeModal && !sedangMengetik) render();
}

function getUserNotifications() {
  return appState.notifications;
}

function getTutorAktif() {
  return appState.users.filter(u => u.role === "tutor" && u.tutorStatus === "active");
}

/* ==================================================================
   App State & Autentikasi (Supabase Auth)
   ================================================================== */
const GUEST_USER = {
  id: null,
  name: "Pengunjung",
  role: "guest",
  roleLabel: "Mode Tamu (Hanya Melihat)",
  nimNip: "Tamu Publik",
  kelas: "Pengunjung Luar",
  semester: "-",
  email: "",
  bio: "",
  avatarBg: "#64748B",
  avatarText: "TM"
};

const appState = {
  isDark: false,
  sidebarOpen: typeof window !== "undefined" ? window.innerWidth > 900 : true,
  tagsExpanded: false,
  isLoggedIn: false,
  users: [],
  questions: [],
  auditLogs: [],
  bimbinganList: [],
  totalTraktiran: 0, // total Traktir Pindor (simulasi) yang diterima akun ini
  notifications: [],
  showNotifDropdown: false,
  currentUserId: null,
  role: "guest",
  showProfileMenu: false,
  notification: null,
  view: "landing", // "landing" | "login" | "register" | "home" | "detail" | "ask" | "profile" | "settings" | "bimbingan"
  activeId: null,
  activeHomeTab: "all",
  adminActiveTab: "dashboard", // "dashboard" | "roles" | "audit"
  adminContentFilter: "all",   // "all" | "open" | "pending" | "solved"
  landingActiveTag: "Struktur Data",
  adminAuditSubTab: "user_auth", // "user_auth" | "forum_academic" | "bimbingan_les"
  adminAuditActionFilter: "all",
  adminAuditUserFilter: "all",
  activeModal: null,
  search: "",
  activeTag: null,
  answerBody: "",
  answerCode: "",
  answerLang: "python",
  showCodeField: false,
  ask: { title: "", tags: "", body: "", lang: "python", code: "" },
};

function getCurrentUser() {
  if (!appState.isLoggedIn) return GUEST_USER;
  return appState.users.find(u => u.id === appState.currentUserId) || GUEST_USER;
}

function jadiTamu() {
  appState.isLoggedIn = false;
  appState.currentUserId = null;
  appState.role = "guest";
  appState.activeHomeTab = "all";
  appState.activeModal = null;
  appState.showNotifDropdown = false;
  appState.bimbinganList = [];
  appState.totalTraktiran = 0;
  appState.notifications = [];
  appState.auditLogs = [];
}

// Memuat akun setelah Supabase menyatakan sesi sah. Hasil: false jika akun tidak boleh masuk.
async function aktifkanSesi(userId) {
  appState.currentUserId = userId;
  try {
    await muatSemuaData();
  } catch (e) {
    jadiTamu();
    throw e;
  }
  const user = appState.users.find(u => u.id === userId);

  if (!user || user.tutorStatus === "pending_verification") {
    await db.auth.signOut({ scope: "local" });
    jadiTamu();
    if (!user) {
      openAlertModal("Profil Tidak Ditemukan", "Akun ini belum memiliki data profil. Hubungi Administrator Program Studi.", "alertTriangle");
    } else {
      openAlertModal(
        "Akun Menunggu Verifikasi Admin",
        `Akun Peer Tutor atas nama <strong>${escapeHtml(user.name)}</strong> masih <strong>menunggu persetujuan Administrator Program Studi</strong>. Silakan coba masuk lagi setelah disetujui.`,
        "alertTriangle"
      );
    }
    return false;
  }

  appState.isLoggedIn = true;
  appState.role = user.role;
  appState.view = "home";
  appState.activeHomeTab = user.role === "tutor" ? "unanswered" : user.role === "dosen" ? "pending_queue" : "all";
  appState.adminActiveTab = "dashboard";
  return true;
}

async function loginUser(email, password) {
  const { data, error } = await db.auth.signInWithPassword({ email, password });
  if (error) throw error;
  if (!(await aktifkanSesi(data.user.id))) return;
  await db.rpc("catat_sesi", { p_action: "LOGIN" });
  const user = getCurrentUser();
  appState.notification = `Selamat datang, <strong>${escapeHtml(user.name)}</strong>! Anda masuk sebagai <strong>${escapeHtml(user.roleLabel)}</strong>.`;
  render();
}

async function logoutUser() {
  try {
    await db.rpc("catat_sesi", { p_action: "LOGOUT" });
    await db.auth.signOut({ scope: "local" });
  } catch (e) {}
  jadiTamu();
  appState.view = "landing";
  render();
  segarkanData();
}

function enterAsGuest() {
  appState.view = "home";
  if (!appState.isLoggedIn) {
    appState.activeHomeTab = "all";
    appState.notification = "Anda sedang menjelajahi forum dalam <strong>Mode Tamu</strong> (Hanya Melihat). Masuk atau buat akun untuk bertanya atau meminta bimbingan belajar coding.";
  }
  render();
}

async function registerUser(form) {
  if (form.name.length < 3) throw new Error("Nama lengkap minimal harus 3 karakter.");
  if (!form.nimNip) throw new Error("NIM / NIP wajib diisi.");
  if (!/^\S+@\S+\.\S+$/.test(form.email)) throw new Error("Format alamat email tidak valid.");
  if (form.password.length < 6) throw new Error("Kata sandi minimal 6 karakter.");
  if (form.password !== form.password2) throw new Error("Konfirmasi kata sandi tidak sama.");

  const { data, error } = await db.auth.signUp({
    email: form.email,
    password: form.password,
    options: {
      emailRedirectTo: window.location.origin + window.location.pathname,
      data: { name: form.name, role: form.role, nim_nip: form.nimNip, kelas: form.kelas, bio: form.bio },
    },
  });
  if (error) throw error;
  if (data.user && data.user.identities && data.user.identities.length === 0) {
    throw new Error("Email ini sudah terdaftar. Silakan masuk.");
  }

  if (!data.session) {
    appState.view = "login";
    openAlertModal("Cek Email Anda", `Tautan konfirmasi dikirim ke <strong>${escapeHtml(form.email)}</strong>. Klik tautan itu dulu, lalu masuk.`, "info");
    return;
  }
  if (await aktifkanSesi(data.user.id)) {
    appState.notification = `Pendaftaran berhasil! Selamat datang, <strong>${escapeHtml(form.name)}</strong>.`;
    render();
  } else {
    appState.view = "landing";
    render();
  }
}

async function mulaiAplikasi() {
  const app = document.getElementById("app");
  let siap = false;
  try { siap = Boolean(db) && !SUPABASE_KEY.includes("GANTI"); } catch (e) {}
  if (!siap) {
    app.textContent = "Supabase belum tersambung. Isi key sb_publishable_... di supabaseClient.js dan pastikan file itu dimuat sebelum app.js.";
    app.style.padding = "40px";
    return;
  }
  app.innerHTML = `<div style="padding:80px 20px;text-align:center;color:var(--textMuted,#415A77)">Memuat Tanya Baris...</div>`;
  try {
    const { data } = await db.auth.getSession();
    if (data.session) await aktifkanSesi(data.session.user.id);
    else await muatSemuaData();
  } catch (e) {
    tampilkanError(pesanError(e));
  }
  render();
}

// Thread yang dibuka lagi oleh penanya dibedakan dari yang belum pernah dijawab
function statusTampil(q) {
  return q.status === "open" && q.answers.length > 0 ? "lanjutan" : q.status;
}

function renderStatusBadge(statusValue) {
  const statusMap = {
    solved: { label: "Selesai", i: "checkCircle", fg: "var(--success)", bg: "var(--successSoft)" },
    answered: { label: "Menunggu pengesahan", i: "messageSquare", fg: "var(--accentYellowText)", bg: "var(--accentYellowSoft)" },
    open: { label: "Belum dijawab", i: "sparkles", fg: "var(--accent)", bg: "var(--accentSoft)" },
    lanjutan: { label: "Ada pertanyaan lanjutan", i: "messageSquare", fg: "var(--accent)", bg: "var(--accentSoft)" },
  };
  const cfg = statusMap[statusValue] || statusMap.open;
  return `<span class="status-badge" style="background:${cfg.bg};color:${cfg.fg};border:1px solid currentColor">${renderIcon(cfg.i, { size: 13, strokeWidth: 2.2 })} ${cfg.label}</span>`;
}

function renderVerificationBadge(verificationStatus) {
  if (verificationStatus === "verified") {
    return `<span class="verification-badge verified">${renderIcon("shieldCheck", { size: 12 })} Terverifikasi Dosen</span>`;
  }
  if (verificationStatus === "needs_revision") {
    return `<span class="verification-badge needs_revision">${renderIcon("alertTriangle", { size: 12 })} Perlu Revisi</span>`;
  }
  return `<span class="verification-badge pending">${renderIcon("sparkles", { size: 12 })} Belum Diverifikasi</span>`;
}

function renderAvatar(userName, userRole = "penanya") {
  const initials = buatInisial(userName);
  const roleClass = userRole === "dosen" ? "dosen" : (userRole === "tutor" || userRole === true) ? "tutor" : userRole === "admin" ? "admin" : "penanya";
  return `<div class="avatar ${roleClass}" title="${escapeAttr(userName)} (${userRole})">${initials}</div>`;
}

/* ==================================================================
   Pusat Notifikasi Dropdown Rendering
   ================================================================== */
function renderNotifDropdown(notifs, unreadCount) {
  const listHtml = notifs.length === 0 ? `
    <div style="padding:32px 20px;text-align:center;color:var(--textMuted);font-size:13px">
      Belum ada notifikasi baru untuk akun ini.
    </div>
  ` : notifs.map(n => {
    let iconName = "sparkles";
    let iconClass = "system";
    if (n.type === "star") { iconName = "star"; iconClass = "star"; }
    else if (n.type === "verified") { iconName = "shieldCheck"; iconClass = "verified"; }
    else if (n.type === "bimbingan") { iconName = "graduationCap"; iconClass = "bimbingan"; }
    else if (n.type === "revision") { iconName = "alertTriangle"; iconClass = "revision"; }
    else if (n.type === "answer") { iconName = "messageSquare"; iconClass = "answer"; }

    return `
      <div class="notif-item ${!n.read ? "unread" : ""}" data-action="open-notif-target" data-nid="${escapeAttr(n.id)}" data-type="${escapeAttr(n.linkType || "home")}" data-target="${escapeAttr(n.targetId || "")}">
        <div class="notif-icon-circle ${iconClass}">
          ${renderIcon(iconName, { size: 16 })}
        </div>
        <div class="notif-body">
          <div class="notif-body-title">${escapeHtml(n.title)}</div>
          <div class="notif-body-msg">${escapeHtml(n.message)}</div>
          <div class="notif-body-time">${escapeHtml(n.time)}</div>
        </div>
        ${!n.read ? `<span style="width:7px;height:7px;border-radius:50%;background:var(--accent);margin-top:6px;flex-shrink:0" title="Belum dibaca"></span>` : ""}
      </div>
    `;
  }).join("");

  return `
    <div class="notif-dropdown">
      <div class="notif-dropdown-header">
        <div class="notif-dropdown-title">
          ${renderIcon("bell", { size: 15, color: "var(--accent)" })}
          <span>Notifikasi Sistem</span>
          ${unreadCount > 0 ? `<span style="background:var(--accent);color:#fff;font-size:10.5px;padding:1px 6px;border-radius:999px;font-weight:700">${unreadCount} Baru</span>` : ""}
        </div>
        ${unreadCount > 0 ? `
          <button class="notif-mark-read-btn" data-action="mark-all-notifs-read">
            Tandai Semua Dibaca
          </button>
        ` : ""}
      </div>
      <div class="notif-list">
        ${listHtml}
      </div>
      <div class="notif-dropdown-footer">
        Dikelola otomatis oleh Sistem Peer Tutor Koding
      </div>
    </div>
  `;
}

/* ==================================================================
   Top Bar (Header Atas - Bersih, Rapi & Elegan Ala Ruang Harian)
   ================================================================== */
function renderTopBar() {
  const user = getCurrentUser();
  const myNotifs = appState.isLoggedIn ? getUserNotifications() : [];
  const unreadCount = myNotifs.filter(n => !n.read).length;

  return `
    <header class="topbar">
      <div class="topbar-inner">
        <!-- Tombol Toggle Sidebar (Garis 3 / Hamburger Icon) -->
        <button class="sidebar-toggle-btn" data-action="toggle-sidebar" title="Buka / Tutup Menu Samping" aria-label="Toggle Menu">
          ${renderIcon("menu", { size: 19, strokeWidth: 2.4 })}
        </button>

        <!-- Logo Brand & Identitas -->
        <button class="brand" data-action="go-home">
          <div class="brand-icon">${renderIcon("code2", { size: 18, color: "#FFFFFF", strokeWidth: 2.4 })}</div>
          <div class="brand-text">
            <span class="brand-name">Tanya Baris</span>
            <span class="brand-sub">Sistem Peer Tutor Koding</span>
          </div>
        </button>

        <div class="spacer"></div>

        <!-- Meta Info & Aksi Cepat di Header Kanan -->
        <div class="topbar-actions">
          <button class="btn-outline topbar-landing-btn" data-action="go-landing" title="Buka Tampilan Depan & Informasi Aplikasi">
            ${renderIcon("home", { size: 14, color: "var(--accent)" })} Tampilan Depan
          </button>

          ${!appState.isLoggedIn ? `
            <div class="topbar-status-pill guest-pill">
              <span class="status-dot-pulse" style="background:var(--accentYellow)"></span> Mode Tamu (Hanya Melihat)
            </div>

            <button class="btn-outline" data-action="go-login" style="font-size:12.5px;padding:6px 13px">
              ${renderIcon("logIn", { size: 14 })} Masuk
            </button>

            <button class="btn-primary" data-action="go-register" style="font-size:12.5px;padding:6px 13px">
              ${renderIcon("userPlus", { size: 14 })} Daftar
            </button>

            <button class="btn-primary" data-action="go-ask" style="font-size:12.5px;padding:6px 14px;background:var(--accentYellow);color:#161a23;font-weight:700">
              ${renderIcon("plus", { size: 15, strokeWidth: 2.6 })} Ajukan Pertanyaan
            </button>
          ` : `
            <div class="topbar-status-pill">
              <span class="status-dot-pulse"></span> Sesi Aktif
            </div>

            ${user.role !== "admin" ? `
              <button class="btn-primary" data-action="go-ask">
                ${renderIcon("plus", { size: 15, strokeWidth: 2.6 })} Ajukan Pertanyaan
              </button>
            ` : ""}

            <!-- Lonceng Notifikasi Real-Time -->
            <div class="notif-wrapper" style="position:relative">
              <button class="icon-btn ${appState.showNotifDropdown ? "active" : ""}" data-action="toggle-notif-dropdown" title="Pusat Notifikasi Real-Time" aria-label="Notifikasi" style="position:relative">
                ${renderIcon("bell", { size: 16 })}
                ${unreadCount > 0 ? `<span class="notif-badge">${unreadCount}</span>` : ""}
              </button>
              ${appState.showNotifDropdown ? renderNotifDropdown(myNotifs, unreadCount) : ""}
            </div>
          `}

          <button class="icon-btn" data-action="toggle-theme" title="Ganti Tema (Biru-Kuning-Putih)" aria-label="Ganti tema">
            ${appState.isDark ? renderIcon("sun", { size: 16, color: "var(--accentYellow)" }) : renderIcon("moon", { size: 16, color: "var(--accent)" })}
          </button>
        </div>
      </div>
    </header>
  `;
}

/* ==================================================================
   Sidebar Navigation, Sub-Menu Tag & Perintilan Akun Full di Kiri (Point 1 & 5)
   ================================================================== */
function getTagCounts() {
  const counts = { semua: appState.questions.length };
  appState.questions.forEach(q => {
    (q.tags || []).forEach(t => {
      const tagLower = t.toLowerCase();
      counts[tagLower] = (counts[tagLower] || 0) + 1;
    });
  });
  return counts;
}

function renderSidebar() {
  const user = getCurrentUser();
  const isAdmin = user.role === "admin";
  const isDosen = user.role === "dosen";
  const isTutor = user.role === "tutor";
  const counts = getTagCounts();
  const allTagsList = ["semua", "python", "javascript", "java", "sql", "algoritma", "database", "rekursi", "react"];

  // Hitung jumlah bimbingan relevan untuk badge sidebar (Penanya hanya melihat miliknya sendiri)
  const userBimbinganCount = user.role === "penanya"
    ? appState.bimbinganList.filter(b => b.tuteeId === user.id).length
    : (user.role === "tutor"
      ? appState.bimbinganList.filter(b => b.tutorId === user.id).length
      : appState.bimbinganList.length);

  getAllTags().forEach(t => {
    if (!allTagsList.includes(t.toLowerCase())) allTagsList.push(t.toLowerCase());
  });

  const initials = user.avatarText || user.name.split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase();

  return `
    <aside class="sidebar">
      <!-- Header Sidebar dengan Tombol Tutup Sidebar (Point 1) -->
      <div class="sidebar-header-bar">
        <div class="sidebar-header-title">
          ${renderIcon("code2", { size: 16, color: "var(--accent)" })}
          <span>MENU SISTEM</span>
        </div>
        <button class="sidebar-collapse-btn" data-action="toggle-sidebar" title="Sembunyikan / Tutup Sidebar">
          ${renderIcon("arrowLeft", { size: 14 })}
        </button>
      </div>

      <!-- Section 1: MENU UTAMA -->
      <div class="sidebar-section">
        <div class="sidebar-section-title">MENU UTAMA</div>

        ${!isAdmin ? `
          <button class="sidebar-nav-item ${appState.view === "home" ? "active" : ""}" data-action="go-home">
            ${renderIcon("code2", { size: 15, color: "var(--accent)" })}
            <span>Beranda Forum</span>
            <span class="sidebar-nav-badge">${appState.questions.length}</span>
          </button>
        ` : `
          <button class="sidebar-nav-item ${appState.view === "home" && appState.adminActiveTab === "dashboard" ? "active" : ""}" data-action="set-admin-tab" data-tab="dashboard">
            ${renderIcon("sparkles", { size: 15, color: "var(--accentYellow)" })}
            <span>Dashboard Konten Forum</span>
            <span class="sidebar-nav-badge">${appState.questions.length}</span>
          </button>
          <button class="sidebar-nav-item ${appState.view === "home" && appState.adminActiveTab === "roles" ? "active" : ""}" data-action="set-admin-tab" data-tab="roles">
            ${renderIcon("user", { size: 15, color: "var(--accent)" })}
            <span>Kelola Role &amp; Pengguna</span>
            <span class="sidebar-nav-badge">${appState.users.length}</span>
          </button>
          <button class="sidebar-nav-item ${appState.view === "home" && appState.adminActiveTab === "audit" ? "active" : ""}" data-action="set-admin-tab" data-tab="audit">
            ${renderIcon("shieldCheck", { size: 15, color: "var(--success)" })}
            <span>Audit Trail &amp; Log</span>
            <span class="sidebar-nav-badge">${appState.auditLogs.length}</span>
          </button>
        `}

        <!-- Menu Bimbingan Belajar Coding (Asistensi Peer Tutor Langsung) -->
        <button class="sidebar-nav-item ${appState.view === "bimbingan" ? "active" : ""}" data-action="go-bimbingan">
          ${renderIcon("graduationCap", { size: 15, color: "var(--accentYellow)" })}
          <span>Bimbingan Belajar Coding</span>
          <span class="sidebar-nav-badge" style="background:var(--accentYellowSoft);color:var(--accentYellowText)">${userBimbinganCount}</span>
        </button>

        ${isDosen ? `
          <button class="sidebar-nav-item ${appState.activeHomeTab === "pending_queue" ? "active" : ""}" data-action="set-home-tab" data-tab="pending_queue">
            ${renderIcon("shieldCheck", { size: 15, color: "var(--accent)" })}
            <span>Antrean Verifikasi</span>
          </button>
        ` : ""}

        ${isTutor ? `
          <button class="sidebar-nav-item ${appState.activeHomeTab === "unanswered" ? "active" : ""}" data-action="set-home-tab" data-tab="unanswered">
            ${renderIcon("messageSquare", { size: 15, color: "var(--accentYellow)" })}
            <span>Perlu Jawaban Tutor</span>
          </button>
        ` : ""}
      </div>

      <!-- Section 2: SUB-MENU TOPIK & BAHASA KODING (BISA DITUTUP-BUKA / ACCORDION) -->
      <div class="sidebar-section">
        <button class="sidebar-accordion-toggle ${appState.tagsExpanded ? "open" : ""}" data-action="toggle-tags-accordion" title="Klik untuk membuka / menutup daftar filter bahasa koding">
          <div style="display:flex;align-items:center;gap:7px">
            ${renderIcon("code2", { size: 14, color: "var(--accentYellow)" })}
            <span class="sidebar-section-title-text">TOPIK &amp; BAHASA</span>
          </div>
          <div style="display:flex;align-items:center;gap:6px">
            ${appState.activeTag ? `<span class="sidebar-active-tag-pill">#${escapeHtml(appState.activeTag)}</span>` : `<span style="font-size:10px;color:var(--textFaint)">${allTagsList.length} filter</span>`}
            <span class="sidebar-accordion-caret">${appState.tagsExpanded ? "▲" : "▼"}</span>
          </div>
        </button>

        ${appState.tagsExpanded ? `
          <div class="sidebar-tags-container" style="animation:popIn 0.15s ease-out">
            ${allTagsList.map(tag => {
              const isActive = (appState.activeTag === null && tag === "semua") || (appState.activeTag === tag);
              const count = counts[tag] || 0;
              return `
                <button class="sidebar-tag-item ${isActive ? "active" : ""}" data-action="sidebar-set-tag" data-tag="${escapeAttr(tag)}">
                  <span>#${escapeHtml(tag)}</span>
                  <span class="sidebar-tag-badge">${count}</span>
                </button>
              `;
            }).join("")}
          </div>
        ` : ""}
      </div>

      <!-- Section 3: PERINTILAN AKUN / STATUS LOGIN DI KIRI BAWAH -->
      <div class="sidebar-user-box">
        ${!appState.isLoggedIn ? `
          <div class="sidebar-user-top">
            <div class="sidebar-user-avatar" style="background:#64748B">TM</div>
            <div class="sidebar-user-meta">
              <span class="sidebar-user-name">Pengunjung</span>
              <span class="sidebar-user-role-badge guest">Mode Tamu</span>
            </div>
          </div>

          <div class="sidebar-user-subinfo" style="line-height:1.45;color:var(--textMuted)">
            Mode Hanya Melihat. Masuk atau daftar akun untuk bertanya &amp; meminta bimbingan.
          </div>

          <div class="sidebar-user-actions-grid" style="grid-template-columns:1fr 1fr;gap:6px;margin-top:8px">
            <button class="sidebar-user-btn" data-action="go-login" style="background:var(--accent);color:#fff;font-weight:700">
              ${renderIcon("logIn", { size: 13, color: "#fff" })} Masuk
            </button>
            <button class="sidebar-user-btn" data-action="go-register" style="background:var(--accentYellow);color:#161a23;font-weight:700">
              ${renderIcon("userPlus", { size: 13, color: "#161a23" })} Daftar
            </button>
            <button class="sidebar-user-btn full-width" data-action="go-landing" style="grid-column:span 2">
              ${renderIcon("home", { size: 13, color: "var(--accent)" })} Tampilan Depan &amp; Info
            </button>
          </div>
        ` : `
          <div class="sidebar-user-top">
            <div class="sidebar-user-avatar" style="background:${user.avatarBg || "var(--accent)"}">
              ${initials}
            </div>
            <div class="sidebar-user-meta">
              <span class="sidebar-user-name" title="${escapeAttr(user.name)}">${escapeHtml(user.name)}</span>
              <span class="sidebar-user-role-badge ${user.role}">${escapeHtml(user.roleLabel)}</span>
            </div>
          </div>

          <div class="sidebar-user-subinfo">
            NIM/NIP: <strong>${escapeHtml(user.nimNip)}</strong> · ${escapeHtml(user.kelas || "Teknik Informatika 5-A")}
          </div>

          <!-- Perintilan Aksi Akun: Profil, Setting, Beralih Akun, Info Depan, Keluar -->
          <div class="sidebar-user-actions-grid">
            <button class="sidebar-user-btn" data-action="go-profile" title="Buka Profil Pengguna">
              ${renderIcon("user", { size: 13, color: "var(--accent)" })} Profil
            </button>
            <button class="sidebar-user-btn" data-action="go-settings" title="Pengaturan Sistem & Tema">
              ${renderIcon("settings", { size: 13, color: "var(--accentYellow)" })} Setting
            </button>
            <button class="sidebar-user-btn" data-action="go-landing" title="Buka Tampilan Depan & Informasi Aplikasi">
              ${renderIcon("home", { size: 13, color: "var(--accent)" })} Info Depan
            </button>
            <button class="sidebar-user-btn" data-action="logout" title="Keluar dari akun dan kembali ke Mode Tamu" style="color:var(--danger)">
              ${renderIcon("logOut", { size: 13, color: "var(--danger)" })} Keluar
            </button>
          </div>
        `}

        <div class="sidebar-user-security-note">
          ${renderIcon("checkCircle", { size: 11, color: "var(--success)" })} ${appState.isLoggedIn ? "Sesi Terautentikasi" : "Mode Tamu Aktif"}
        </div>
      </div>
    </aside>
  `;
}

/* ==================================================================
   1. HALAMAN SENDIRI: Profile Pengguna (Bukan Pop-up)
   ================================================================== */
function renderProfilePage() {
  const user = getCurrentUser();

  return `
    <div style="max-width:720px;margin:0 auto">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:18px">
        <button class="back-btn" data-action="go-home" style="margin-bottom:0">
          ${renderIcon("arrowLeft", { size: 15 })} Kembali ke Dashboard
        </button>
        <button class="icon-btn" data-action="go-home" title="Tutup Halaman (X)" aria-label="Tutup">
          ${renderIcon("x", { size: 18 })}
        </button>
      </div>

      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;flex-wrap:wrap;gap:10px">
        <div>
          <h1 style="margin:0 0 4px;font-size:24px;font-weight:700">Profil Pengguna</h1>
          <p style="margin:0;color:var(--textMuted);font-size:13.5px">Identitas akun akademik Anda dalam Sistem Peer Tutor</p>
        </div>
        <span class="verification-badge verified" style="font-size:12px;padding:6px 14px">
          ${escapeHtml(user.roleLabel)}
        </span>
      </div>

      <!-- Card Ringkasan Akun -->
      <div style="background:var(--panel);border:1px solid var(--border);border-radius:16px;padding:22px;margin-bottom:22px;display:flex;align-items:center;gap:18px">
        <div class="avatar ${user.role}" style="width:68px;height:68px;border-radius:18px;font-size:22px;font-weight:700">
          ${user.avatarText || "US"}
        </div>
        <div style="flex:1">
          <div style="font-size:18px;font-weight:700;color:var(--text)">${escapeHtml(user.name)}</div>
          <div style="font-size:13px;color:var(--textMuted);margin-top:3px">
            NIM/NIP: <strong>${escapeHtml(user.nimNip)}</strong> · ${escapeHtml(user.kelas || "Teknik Informatika")} · ${escapeHtml(user.semester || "UIN Jakarta")}
          </div>
          <div style="font-size:12.5px;color:var(--accent);margin-top:4px">${escapeHtml(user.email)}</div>
        </div>
      </div>

      <!-- Formulir Edit Profil -->
      <div style="background:var(--panel);border:1px solid var(--border);border-radius:16px;padding:24px">
        <h3 style="margin:0 0 16px;font-size:15.5px;font-weight:700">Perbarui Data Identitas</h3>

        <div class="form-grid">
          <div class="form-group full">
            <label>Nama Lengkap (Wajib)</label>
            <input type="text" id="prof-name" value="${escapeAttr(user.name)}" />
          </div>

          <div class="form-group">
            <label>NIM / NIP</label>
            <input type="text" id="prof-nim" value="${escapeAttr(user.nimNip)}" />
          </div>

          <div class="form-group">
            <label>Kelas (Mahasiswa)</label>
            <input type="text" id="prof-kelas" value="${escapeAttr(user.kelas || "")}" placeholder="contoh: Teknik Informatika 5-A" />
          </div>

          <div class="form-group">
            <label>Semester / Angkatan</label>
            <input type="text" id="prof-semester" value="${escapeAttr(user.semester || "")}" placeholder="contoh: Semester 5 (2024)" />
          </div>

          <div class="form-group">
            <label>Alamat Email Kampus</label>
            <input type="email" id="prof-email" value="${escapeAttr(user.email || "")}" disabled title="Email dipakai untuk masuk dan tidak bisa diubah di sini" />
          </div>

          <div class="form-group full">
            <label>Bio / Minat Pemrograman</label>
            <textarea id="prof-bio" rows="3" placeholder="Ceritakan ketertarikan atau keahlian koding Anda...">${escapeHtml(user.bio || "")}</textarea>
          </div>

          <div class="form-group full" style="display:flex;justify-content:flex-end;gap:12px;margin-top:14px">
            <button class="btn-outline" data-action="go-home" style="padding:10px 18px">Batal</button>
            <button class="btn-primary" data-action="save-profile" style="padding:10px 22px">
              ${renderIcon("checkCircle", { size: 15 })} Simpan Perubahan Profil
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

/* ==================================================================
   2. HALAMAN SENDIRI: Setting (Bukan Pop-up)
   ================================================================== */
function renderSettingsPage() {
  const user = getCurrentUser();

  return `
    <div style="max-width:720px;margin:0 auto">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:18px">
        <button class="back-btn" data-action="go-home" style="margin-bottom:0">
          ${renderIcon("arrowLeft", { size: 15 })} Kembali ke Dashboard
        </button>
        <button class="icon-btn" data-action="go-home" title="Tutup Halaman (X)" aria-label="Tutup">
          ${renderIcon("x", { size: 18 })}
        </button>
      </div>

      <h1 style="margin:0 0 4px;font-size:24px;font-weight:700">Pengaturan Sistem &amp; Akun</h1>
      <p style="margin:0 0 24px;color:var(--textMuted);font-size:13.5px">Konfigurasi preferensi tampilan aplikasi.</p>

      <div style="display:flex;flex-direction:column;gap:18px">
        <!-- Tema Tampilan -->
        <div style="background:var(--panel);border:1px solid var(--border);border-radius:16px;padding:22px">
          <div style="font-size:15.5px;font-weight:700;margin-bottom:4px">Tema Tampilan Antarmuka</div>
          <p style="font-size:13px;color:var(--textMuted);margin:0 0 16px">Pilih tema yang paling nyaman untuk Anda membaca dan menulis baris kode pemrograman:</p>
          <div style="display:flex;gap:12px;flex-wrap:wrap">
            <button class="btn-outline ${appState.isDark ? "active" : ""}" data-action="set-theme-dark" style="flex:1 1 180px;display:flex;align-items:center;justify-content:center;gap:8px;padding:12px;border-radius:10px;${appState.isDark ? "border-color:var(--accent);background:var(--accentSoft);color:var(--accent);font-weight:700" : ""}">
              ${renderIcon("moon", { size: 16 })} Dark Mode (Gelap)
            </button>
            <button class="btn-outline ${!appState.isDark ? "active" : ""}" data-action="set-theme-light" style="flex:1 1 180px;display:flex;align-items:center;justify-content:center;gap:8px;padding:12px;border-radius:10px;${!appState.isDark ? "border-color:var(--accent);background:var(--accentSoft);color:var(--accent);font-weight:700" : ""}">
              ${renderIcon("sun", { size: 16 })} Light Mode (Terang)
            </button>
          </div>
        </div>

      </div>
    </div>
  `;
}

/* ==================================================================
   4. HALAMAN SENDIRI: Layanan Bimbingan Belajar Coding (1-on-1 Mentoring)
   ================================================================== */
function renderBimbinganPage() {
  const user = getCurrentUser();

  // Filter bimbingan berdasarkan peran: Penanya hanya melihat riwayat miliknya sendiri
  let displayedBimbingan = appState.bimbinganList;
  let pageSubtitle = "Sistem bimbingan belajar coding 1-on-1: Penanya mengajukan kendala pemrograman, lalu mahasiswa tutor yang menentukan jadwal & ruang pertemuan.";
  let listHeading = `Daftar Sesi Bimbingan Belajar Coding (${displayedBimbingan.length} Sesi)`;
  let listSubtext = "Sesi konsultasi interaktif tatap muka di kampus atau daring via Google Meet resmi.";
  let emptyStateMsg = "Belum ada sesi bimbingan belajar coding yang tercatat. Silakan ajukan permohonan bimbingan pertama Anda!";

  if (user.role === "penanya") {
    displayedBimbingan = appState.bimbinganList.filter(b => b.tuteeId === user.id);
    pageSubtitle = "Riwayat & Jadwal Bimbingan Belajar Coding Pribadi: Ajukan permohonan ke tutor pilihan Anda dan pantau penetapan jadwal pertemuan.";
    listHeading = `Daftar Bimbingan Belajar Coding Saya (${displayedBimbingan.length} Sesi)`;
    listSubtext = "Riwayat permohonan dan jadwal bimbingan privat Anda bersama mahasiswa peer tutor (Privat).";
    emptyStateMsg = "Anda belum memiliki riwayat bimbingan belajar coding. Klik '+ Minta Bimbingan Belajar Coding ke Tutor' di atas untuk mengajukan sesi pertama Anda!";
  } else if (user.role === "tutor") {
    displayedBimbingan = appState.bimbinganList.filter(b => b.tutorId === user.id);
    pageSubtitle = "Ruang Kerja Asistensi Tutor: Tinjau permohonan bimbingan belajar coding masuk, tetapkan jadwal pertemuan, dan dampingi mahasiswa tutee.";
    listHeading = `Daftar Permohonan & Sesi Bimbingan (${displayedBimbingan.length} Sesi)`;
    listSubtext = "Permohonan bimbingan yang masuk dan sesi bimbingan yang Anda ampu.";
    emptyStateMsg = "Belum ada permohonan bimbingan belajar coding yang masuk atau ditujukan kepada Anda.";
  } else if (user.role === "guest") {
    pageSubtitle = "Eksplorasi Program Bimbingan Belajar Coding: Mahasiswa penanya dapat meminta bimbingan 1-on-1 ke tutor siaga. Masuk atau buat akun untuk mengajukan sesi!";
    listHeading = "Sesi Bimbingan Belajar Coding";
    listSubtext = "Data sesi bersifat privat dan hanya terlihat oleh pesertanya.";
    emptyStateMsg = "Masuk ke akun Anda untuk melihat dan mengajukan sesi bimbingan.";
  } else {
    pageSubtitle = "Panel Pengawasan Asistensi Akademik: Monitoring seluruh riwayat dan pelaksanaan bimbingan belajar coding mahasiswa di lingkungan Prodi TI.";
    listHeading = `Monitoring Seluruh Bimbingan Belajar Coding (${displayedBimbingan.length} Sesi)`;
    listSubtext = "Rekap data program peer mentoring mahasiswa Teknik Informatika UIN Syarif Hidayatullah Jakarta.";
  }

  const scheduledCount = displayedBimbingan.filter(b => b.status === "scheduled").length;
  const pendingCount = displayedBimbingan.filter(b => b.status === "pending").length;
  const completedCount = displayedBimbingan.filter(b => b.status === "completed").length;

  let headerActionHtml = "";
  if (user.role === "penanya" || user.role === "guest") {
    headerActionHtml = `
      <button class="btn-primary" data-action="open-request-bimbingan" style="padding:10px 18px">
        ${renderIcon("plus", { size: 15, strokeWidth: 2.6 })} Minta Bimbingan Belajar Coding ke Tutor
      </button>
    `;
  } else if (user.role === "tutor") {
    headerActionHtml = `
      <div style="display:flex;align-items:center;gap:10px">
        <span style="background:var(--accentYellowSoft);color:var(--accentYellowText);padding:8px 14px;border-radius:10px;font-size:12.5px;font-weight:700;border:1px solid rgba(245,158,11,0.3)">
          ${renderIcon("sparkles", { size: 14, color: "var(--accentYellowText)" })} ${pendingCount} Permintaan Menunggu Jadwal Anda
        </span>
      </div>
    `;
  } else {
    headerActionHtml = `
      <span style="background:var(--accentSoft);color:var(--accent);padding:8px 14px;border-radius:10px;font-size:12.5px;font-weight:600">
        ${renderIcon("shieldCheck", { size: 14 })} Pengawasan Program Asistensi
      </span>
    `;
  }

  return `
    <div style="max-width:960px;margin:0 auto">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:18px">
        <button class="back-btn" data-action="go-home" style="margin-bottom:0">
          ${renderIcon("arrowLeft", { size: 15 })} Kembali ke Dashboard
        </button>
        <button class="icon-btn" data-action="go-home" title="Tutup Halaman (X)" aria-label="Tutup">
          ${renderIcon("x", { size: 18 })}
        </button>
      </div>

      <!-- Header Halaman Bimbingan Belajar Coding (Bersih Tanpa Label Uppercase) -->
      <div class="home-header" style="margin-bottom:22px">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">
          <div>
            <h1 style="margin:0 0 4px;font-size:24px;font-weight:700;color:var(--text)">Layanan Bimbingan Belajar Coding</h1>
            <p style="margin:0;font-size:13.5px;color:var(--textMuted)">${pageSubtitle}</p>
          </div>
          ${headerActionHtml}
        </div>
      </div>

      <!-- 4 Stat Cards Ringkasan Bimbingan Belajar Coding -->
      <div class="stat-grid">
        <div class="stat-card">
          <div class="stat-card-header">
            <span class="stat-card-label">Sesi Terjadwal</span>
            <div class="stat-card-icon blue">${renderIcon("shieldCheck", { size: 18 })}</div>
          </div>
          <div class="stat-card-val" style="color:var(--accent)">${scheduledCount}</div>
          <div class="stat-card-desc">Sesi aktif siap berlangsung</div>
        </div>

        <div class="stat-card">
          <div class="stat-card-header">
            <span class="stat-card-label">Menunggu Jadwal Tutor</span>
            <div class="stat-card-icon yellow">${renderIcon("sparkles", { size: 18 })}</div>
          </div>
          <div class="stat-card-val" style="color:var(--accentYellowHover)">${pendingCount}</div>
          <div class="stat-card-desc">Permintaan butuh waktu tutor</div>
        </div>

        <div class="stat-card">
          <div class="stat-card-header">
            <span class="stat-card-label">Selesai Dibimbing</span>
            <div class="stat-card-icon green">${renderIcon("checkCircle", { size: 18 })}</div>
          </div>
          <div class="stat-card-val" style="color:var(--success)">${completedCount}</div>
          <div class="stat-card-desc">Riwayat jam asistensi tuntas</div>
        </div>

        <div class="stat-card">
          <div class="stat-card-header">
            <span class="stat-card-label">Peer Tutor Siaga</span>
            <div class="stat-card-icon purple">${renderIcon("user", { size: 18 })}</div>
          </div>
          <div class="stat-card-val">${getTutorAktif().length} Tutor</div>
          <div class="stat-card-desc">Siap menerima permohonan</div>
        </div>
      </div>

      <!-- Alur Panduan Bimbingan Belajar Coding -->
      <div style="background:var(--panelAlt);border:1px solid var(--border);border-radius:12px;padding:12px 18px;margin-bottom:20px;display:flex;align-items:center;gap:12px">
        <div style="color:var(--accentYellow)">${renderIcon("sparkles", { size: 20 })}</div>
        <div style="font-size:13px;color:var(--text);line-height:1.5">
          <strong>Alur Sistem Bimbingan Belajar Coding:</strong> 
          Mahasiswa Penanya mengajukan permohonan bimbingan belajar coding beserta usulan waktu luang &rarr; 
          Mahasiswa Peer Tutor meninjau lalu <strong>menetapkan jadwal resmi &amp; link Google Meet</strong> &rarr; 
          Sesi bimbingan tatap muka / daring dilaksanakan sesuai jadwal.
        </div>
      </div>

      <!-- Daftar Sesi Bimbingan Belajar Coding -->
      <div style="background:var(--panel);border:1px solid var(--border);border-radius:16px;padding:22px;box-shadow:var(--shadow)">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;flex-wrap:wrap;gap:10px">
          <div>
            <h3 style="margin:0 0 4px;font-size:16px;font-weight:700">${listHeading}</h3>
            <p style="margin:0;font-size:12.5px;color:var(--textMuted)">${listSubtext}</p>
          </div>
          ${user.role === "penanya" || user.role === "guest" ? `
            <button class="btn-outline" data-action="open-request-bimbingan" style="font-size:12.5px;padding:7px 12px">
              ${renderIcon("plus", { size: 13 })} Minta Bimbingan Baru
            </button>
          ` : ""}
        </div>

        <div style="display:flex;flex-direction:column;gap:14px">
          ${displayedBimbingan.length === 0 ? `
            <div class="empty-state">${emptyStateMsg}</div>
          ` : displayedBimbingan.map(b => {
            const isScheduled = b.status === "scheduled";
            const isCompleted = b.status === "completed";
            const isPending = b.status === "pending";
            const bolehKelola = user.role === "admin" || b.tutorId === user.id || b.tuteeId === user.id;

            let statusBadge = `<span class="verification-badge pending">${renderIcon("sparkles", { size: 12 })} Menunggu Jadwal Tutor</span>`;
            if (isScheduled) statusBadge = `<span class="verification-badge verified" style="background:var(--accentSoft);color:var(--accent);border-color:var(--accent)">${renderIcon("checkCircle", { size: 12 })} Sesi Terjadwal</span>`;
            if (isCompleted) statusBadge = `<span class="verification-badge verified">${renderIcon("checkCircle", { size: 12 })} Selesai Dibimbing</span>`;

            return `
              <div style="background:var(--panelAlt);border:1px solid var(--border);border-radius:14px;padding:18px 20px;transition:all 0.15s ease">
                <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:10px">
                  <div style="display:flex;align-items:center;gap:10px">
                    <span class="meta-tag" style="background:var(--panel);padding:3px 8px;border-radius:6px;border:1px solid var(--border);font-weight:700">#${escapeHtml(b.bahasa || "koding")}</span>
                    <strong style="font-size:15px;color:var(--text)">${escapeHtml(b.topik)}</strong>
                  </div>
                  ${statusBadge}
                </div>

                <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(200px, 1fr));gap:10px;margin-bottom:12px;font-size:13px;color:var(--textMuted)">
                  <div>👤 <strong>Mahasiswa Pemohon:</strong> ${escapeHtml(b.tutee)}</div>
                  <div>🎓 <strong>Peer Tutor:</strong> ${escapeHtml(b.tutor)}</div>
                  ${isPending ? `
                    <div>📅 <strong>Usulan Penanya:</strong> ${escapeHtml(b.preferensiWaktu || "Fleksibel")}</div>
                    <div>⏰ <strong>Status Jadwal:</strong> <span style="color:var(--accentYellowText);font-weight:600">Menunggu tutor menentukan jadwal</span></div>
                  ` : `
                    <div>📅 <strong>Jadwal Resmi:</strong> <strong style="color:var(--accent)">${escapeHtml(b.jadwal)}</strong></div>
                    <div>📍 <strong>Tempat / Media:</strong> ${escapeHtml(b.tempat || "Google Meet")}</div>
                  `}
                </div>

                ${b.catatan ? `
                  <div style="background:var(--panel);padding:10px 14px;border-radius:10px;font-size:12.5px;color:var(--text);margin-bottom:12px;border:1px solid var(--border)">
                    📝 <strong>Fokus Kendala / Materi:</strong> ${escapeHtml(b.catatan)}
                  </div>
                ` : ""}

                <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px">
                  <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
                    ${isPending ? (
                      (user.role === "tutor" || user.role === "admin") ? `
                        <button class="btn-primary" data-action="tutor-set-jadwal" data-bid="${escapeAttr(b.id)}" style="background:var(--accentYellow);color:#161a23;font-weight:700;padding:7px 14px;font-size:12.5px;box-shadow:0 2px 8px rgba(245,158,11,0.25)">
                          ${renderIcon("calendar", { size: 14, color: "#161a23" })} Beri &amp; Tetapkan Jadwal Bimbingan Belajar Coding
                        </button>
                      ` : `
                        <span style="font-size:12px;color:var(--textMuted)">Permintaan terkirim ke Tutor ${escapeHtml(b.tutor)}. Menunggu jadwal ditetapkan.</span>
                      `
                    ) : ""}

                    ${isScheduled ? `
                      ${b.meetUrl ? `
                        <a href="${escapeAttr(b.meetUrl)}" target="_blank" class="btn-primary" style="padding:6px 12px;font-size:12px;text-decoration:none">
                          ${renderIcon("messageSquare", { size: 13 })} Gabung Google Meet
                        </a>
                      ` : ""}

                      ${(user.role === "tutor" || user.role === "admin") ? `
                        <button class="btn-outline" data-action="tutor-set-jadwal" data-bid="${escapeAttr(b.id)}" style="padding:6px 12px;font-size:12px" title="Ubah tanggal, jam, atau ruang">
                          ${renderIcon("edit3", { size: 13 })} Ubah Jadwal
                        </button>
                      ` : ""}

                      ${bolehKelola ? `<button class="btn-outline" data-action="complete-bimbingan" data-bid="${escapeAttr(b.id)}" style="padding:6px 12px;font-size:12px">
                        ${renderIcon("checkCircle", { size: 13 })} Tandai Selesai
                      </button>` : ""}
                    ` : ""}

                    ${isCompleted ? `
                      <span style="font-size:12px;color:var(--success);font-weight:600">✓ Sesi bimbingan belajar coding selesai &amp; tercatat di audit trail</span>
                    ` : ""}
                  </div>

                  ${!isCompleted && bolehKelola ? `
                    <button class="btn-outline" data-action="cancel-bimbingan" data-bid="${escapeAttr(b.id)}" style="padding:5px 10px;font-size:11.5px;color:var(--danger);border-color:var(--danger)" title="Batalkan permintaan atau jadwal bimbingan belajar coding ini">
                      ${isPending ? "Batalkan Permintaan" : "Batalkan Sesi"}
                    </button>
                  ` : ""}
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    </div>
  `;
}

function getAllTags() {
  const tagSet = new Set();
  appState.questions.forEach(item => item.tags.forEach(tag => tagSet.add(tag)));
  return Array.from(tagSet);
}

function getFilteredQuestions() {
  return appState.questions.filter(item => {
    const matchesSearch = !appState.search || item.title.toLowerCase().includes(appState.search.trim().toLowerCase());
    const matchesTag = !appState.activeTag || item.tags.includes(appState.activeTag);
    return matchesSearch && matchesTag;
  });
}

function renderQuestionCard(questionItem) {
  const excerpt = questionItem.body.length > 130 ? questionItem.body.slice(0, 130) + "…" : questionItem.body;
  const tagSpans = questionItem.tags.slice(0, 3).map(tag => `<span class="meta-tag">#${escapeHtml(tag)}</span>`).join("");
  const authorRole = questionItem.authorRole || "penanya";

  return `
    <button class="question-card" data-action="open-question" data-id="${escapeAttr(questionItem.id)}">
      ${renderAvatar(questionItem.author, authorRole)}
      <div class="question-body">
        <h3 class="question-title">${escapeHtml(questionItem.title)}</h3>
        <p class="question-excerpt">${escapeHtml(excerpt)}</p>
        <div class="question-meta">
          ${renderStatusBadge(statusTampil(questionItem))}
          ${tagSpans}
          <span class="meta-fill"></span>
          <span class="meta-stat">${renderIcon("messageSquare", { size: 13 })} ${questionItem.answers.length}</span>
          <span class="meta-stat">${renderIcon("eye", { size: 13 })} ${questionItem.views}</span>
          <span class="meta-author">${escapeHtml(questionItem.author)} · ${escapeHtml(questionItem.createdAt)}</span>
        </div>
      </div>
    </button>`;
}

/* ==================================================================
   Halaman Utama Penanya (Tutee) - Desain Rapi & Bersih Ala Ruang Harian
   ================================================================== */
function renderHomeTutee(user) {
  const myQuestions = appState.questions.filter(q => q.authorId === user.id);
  const mySolvedCount = (user.role === "guest" ? appState.questions : myQuestions).filter(q => q.status === "solved").length;
  const totalTutors = getTutorAktif().length;

  let displayedList = getFilteredQuestions();
  if (appState.activeHomeTab === "my_questions") {
    displayedList = displayedList.filter(q => q.authorId === user.id);
  }

  const listHtml = displayedList.length === 0
    ? `<div class="empty-state">${appState.activeHomeTab === "my_questions" ? "Anda belum mengajukan pertanyaan. Klik 'Ajukan Pertanyaan Baru' untuk bertanya ke peer tutor." : "Tidak ada pertanyaan yang cocok dengan pencarian atau filter topik aktif."}</div>`
    : displayedList.map(renderQuestionCard).join("");

  return `
    <div>
      <!-- Header Workspace Bersih & Terstruktur -->
      <div class="home-header" style="margin-bottom:20px">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">
          <div>
            <h1 style="margin:0 0 4px;font-size:24px;font-weight:700;color:var(--text)">
              ${user.role === "guest" ? "Halo, Pengunjung (Mode Tamu)" : `Halo, ${escapeHtml(user.name)}`}
            </h1>
            <p style="margin:0;font-size:13.5px;color:var(--textMuted)">
              ${user.role === "guest" 
                ? "Selamat datang di forum Tanya Baris! Anda dapat bebas melihat seluruh diskusi koding &amp; solusi terverifikasi. Masuk atau daftar akun untuk bertanya atau meminta bimbingan belajar coding." 
                : "Selamat datang di forum Tanya Baris! Pantau kendala koding Anda atau temukan solusi resmi dari rekan peer tutor."}
            </p>
          </div>
          ${user.role === "guest" ? `
            <div style="display:flex;gap:10px;flex-wrap:wrap">
              <button class="btn-primary" data-action="go-ask" style="padding:9px 18px;background:var(--accentYellow);color:#161a23;font-weight:700">
                ${renderIcon("plus", { size: 15, strokeWidth: 2.6 })} Ajukan Pertanyaan
              </button>
              <button class="btn-outline" data-action="go-login" style="padding:9px 14px">
                ${renderIcon("logIn", { size: 14 })} Masuk Akun
              </button>
            </div>
          ` : `
            <button class="btn-primary" data-action="go-ask" style="padding:9px 18px">
              ${renderIcon("plus", { size: 15, strokeWidth: 2.6 })} Ajukan Pertanyaan Baru
            </button>
          `}
        </div>
      </div>

      <!-- 4 Kartu Metrik Ringkasan Utama (Stat Cards - Bergaya Gambar 2) -->
      <div class="stat-grid">
        <div class="stat-card">
          <div class="stat-card-header">
            <span class="stat-card-label">${user.role === "guest" ? "Katalog Pertanyaan" : "Pertanyaan Saya"}</span>
            <div class="stat-card-icon blue">${renderIcon("user", { size: 18 })}</div>
          </div>
          <div class="stat-card-val">${user.role === "guest" ? appState.questions.length : myQuestions.length}</div>
          <div class="stat-card-desc">${user.role === "guest" ? "Diskusi pemrograman aktif di forum" : "Pertanyaan aktif diajukan di forum"}</div>
        </div>

        <div class="stat-card">
          <div class="stat-card-header">
            <span class="stat-card-label">Pertanyaan Selesai</span>
            <div class="stat-card-icon green">${renderIcon("checkCircle", { size: 18 })}</div>
          </div>
          <div class="stat-card-val" style="color:var(--success)">${mySolvedCount}</div>
          <div class="stat-card-desc">Disahkan penanya, dosen, atau admin</div>
        </div>

        <div class="stat-card">
          <div class="stat-card-header">
            <span class="stat-card-label">Peer Tutor Siaga</span>
            <div class="stat-card-icon yellow">${renderIcon("sparkles", { size: 18 })}</div>
          </div>
          <div class="stat-card-val" style="color:var(--accentYellowHover)">${totalTutors}</div>
          <div class="stat-card-desc">Rekan mahasiswa tutor aktif membantu</div>
        </div>

        <div class="stat-card">
          <div class="stat-card-header">
            <span class="stat-card-label">Total Diskusi di Forum</span>
            <div class="stat-card-icon purple">${renderIcon("messageSquare", { size: 18 })}</div>
          </div>
          <div class="stat-card-val">${appState.questions.length}</div>
          <div class="stat-card-desc">Arsip thread kendala pemrograman</div>
        </div>
      </div>

      <!-- Banner Filter Topik Aktif (Jika filter dipilih dari Sidebar Kiri) -->
      ${appState.activeTag ? `
        <div class="active-tag-banner">
          <span>Menampilkan pertanyaan dengan topik: <strong>#${escapeHtml(appState.activeTag)}</strong></span>
          <button class="clear-tag-btn" data-action="sidebar-set-tag" data-tag="semua">✕ Hapus Filter</button>
        </div>
      ` : ""}

      <!-- Baris Kontrol Forum: Tabs Navigasi & Pencarian Rapi (Tanpa #semua di Beranda!) -->
      <div class="forum-controls-row">
        <div class="home-nav-tabs" style="margin-bottom:0;border-bottom:none;padding-bottom:0">
          <button class="home-tab-btn ${appState.activeHomeTab === "all" ? "active" : ""}" data-action="set-home-tab" data-tab="all">
            ${renderIcon("messageSquare", { size: 14 })} Semua Diskusi Forum <span class="home-tab-badge">${appState.questions.length}</span>
          </button>
          <button class="home-tab-btn ${appState.activeHomeTab === "my_questions" ? "active" : ""}" data-action="set-home-tab" data-tab="my_questions">
            ${renderIcon("user", { size: 14 })} Pertanyaan Saya <span class="home-tab-badge">${myQuestions.length}</span>
          </button>
        </div>

        <div class="forum-search-box">
          ${renderIcon("search", { size: 15, color: "var(--textFaint)" })}
          <input id="search-input" type="text" placeholder="Cari pertanyaan, pesan error, algoritma..." value="${escapeAttr(appState.search)}" />
        </div>
      </div>

      <!-- Feed Daftar Pertanyaan Forum -->
      <div class="question-list">${listHtml}</div>
    </div>`;
}

/* ==================================================================
   Halaman Utama Mahasiswa Tutor - Desain Rapi & Bersih Ala Ruang Harian
   ================================================================== */
function renderHomeTutor(user) {
  const openQuestions = appState.questions.filter(q => q.status === "open" || q.answers.length === 0);

  const myRevisionsNeeded = [];
  appState.questions.forEach(q => {
    q.answers.forEach(a => {
      if (a.verificationStatus === "needs_revision" && a.authorId === user.id) {
        myRevisionsNeeded.push({ question: q, answer: a });
      }
    });
  });

  const myAnswers = [];
  appState.questions.forEach(q => {
    q.answers.forEach(a => {
      if (a.authorId === user.id) myAnswers.push(a);
    });
  });
  const myVerifiedAnswers = myAnswers.filter(a => a.verificationStatus === "verified");

  let contentHtml = "";

  if (appState.activeHomeTab === "my_revisions") {
    if (myRevisionsNeeded.length === 0) {
      contentHtml = `<div class="empty-state">Bagus sekali! Tidak ada catatan revisi dari dosen saat ini. Semua jawaban tutor sudah sesuai standar.</div>`;
    } else {
      contentHtml = `
        <div style="margin-bottom:14px;font-size:13.5px;color:var(--textMuted)">
          Jawaban yang dikembalikan oleh dosen pengampu dan membutuhkan perbaikan kode/penjelasan:
        </div>
        <div class="question-list">
          ${myRevisionsNeeded.map(({ question, answer }) => `
            <div class="question-card" style="border-left:4px solid var(--warn);cursor:default">
              <div class="question-body">
                <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px">
                  <span class="verification-badge needs_revision">${renderIcon("alertTriangle", { size: 12 })} Perlu Revisi</span>
                  <span style="font-size:12.5px;color:var(--textMuted)">Pertanyaan: <strong>${escapeHtml(question.title)}</strong></span>
                </div>
                <div class="revision-note-box" style="margin:8px 0 12px">
                  <div class="revision-note-header">${renderIcon("alertTriangle", { size: 13 })} Catatan Koreksi dari Dosen (${escapeHtml(answer.verifier || "Dosen")}):</div>
                  <div>${escapeHtml(answer.revisionNote || "Mohon perbaiki implementasi kode.")}</div>
                </div>
                <p style="font-size:13px;color:var(--textMuted);margin:0 0 10px">Jawaban saat ini: <em>"${escapeHtml(answer.body.slice(0, 100))}..."</em></p>
                <button class="btn-primary" data-action="open-question" data-id="${escapeAttr(question.id)}" style="display:inline-flex;font-size:12.5px;padding:7px 13px">
                  ${renderIcon("edit3", { size: 14 })} Buka Pertanyaan &amp; Perbaiki Jawaban
                </button>
              </div>
            </div>
          `).join("")}
        </div>
      `;
    }
  } else {
    let displayedList = getFilteredQuestions();
    if (appState.activeHomeTab === "unanswered") {
      displayedList = displayedList.filter(q => q.status === "open" || q.answers.length === 0);
    }

    contentHtml = `
      <div class="question-list">
        ${displayedList.length === 0 ? `<div class="empty-state">Tidak ada pertanyaan terbuka saat ini. Kerja bagus!</div>` : displayedList.map(renderQuestionCard).join("")}
      </div>
    `;
  }

  return `
    <div>
      <!-- Header Workspace Tutor -->
      <div class="home-header" style="margin-bottom:20px">
        <h1 style="margin:0 0 4px;font-size:24px;font-weight:700;color:var(--text)">Halo, ${escapeHtml(user.name)}</h1>
        <p style="margin:0;font-size:13.5px;color:var(--textMuted)">Ruang kerja <strong>Mahasiswa Peer Tutor</strong> (${escapeHtml(user.kelas || "Teknik Informatika")}). Bantu rekan memecahkan kendala koding, kirim usulan solusi, dan tanggapi catatan revisi dosen.</p>
      </div>

      <!-- 4 Stat Cards Bergaya Gambar 2 -->
      <div class="stat-grid">
        <div class="stat-card">
          <div class="stat-card-header">
            <span class="stat-card-label">Pertanyaan Butuh Solusi</span>
            <div class="stat-card-icon yellow">${renderIcon("sparkles", { size: 18 })}</div>
          </div>
          <div class="stat-card-val" style="color:var(--accentYellowHover)">${openQuestions.length}</div>
          <div class="stat-card-desc">Menunggu usulan kode dari Anda</div>
        </div>

        <div class="stat-card">
          <div class="stat-card-header">
            <span class="stat-card-label">Perlu Tindakan: Revisi Dosen</span>
            <div class="stat-card-icon red" style="background:var(--warnSoft);color:var(--warn)">${renderIcon("alertTriangle", { size: 18 })}</div>
          </div>
          <div class="stat-card-val" style="${myRevisionsNeeded.length > 0 ? "color:var(--warn)" : ""}">${myRevisionsNeeded.length}</div>
          <div class="stat-card-desc">Catatan perbaikan verifikator</div>
        </div>

        <div class="stat-card">
          <div class="stat-card-header">
            <span class="stat-card-label">Jawaban Terverifikasi</span>
            <div class="stat-card-icon green">${renderIcon("checkCircle", { size: 18 })}</div>
          </div>
          <div class="stat-card-val" style="color:var(--success)">${myVerifiedAnswers.length}</div>
          <div class="stat-card-desc">Solusi disahkan secara akademik</div>
        </div>

        <div class="stat-card">
          <div class="stat-card-header">
            <span class="stat-card-label">Total Diskusi di Forum</span>
            <div class="stat-card-icon blue">${renderIcon("messageSquare", { size: 18 })}</div>
          </div>
          <div class="stat-card-val">${appState.questions.length}</div>
          <div class="stat-card-desc">Seluruh arsip thread diskusi</div>
        </div>

        <div class="stat-card">
          <div class="stat-card-header">
            <span class="stat-card-label">Traktiran Pindor</span>
            <div class="stat-card-icon yellow" style="font-size:18px">🎁</div>
          </div>
          <div class="stat-card-val" style="font-size:24px">${formatRupiah(appState.totalTraktiran)}</div>
          <div class="stat-card-desc">Apresiasi dari penanya (simulasi)</div>
        </div>
      </div>

      <!-- Banner Filter Topik Aktif (Jika filter dipilih dari Sidebar Kiri) -->
      ${appState.activeTag ? `
        <div class="active-tag-banner">
          <span>Menampilkan topik: <strong>#${escapeHtml(appState.activeTag)}</strong></span>
          <button class="clear-tag-btn" data-action="sidebar-set-tag" data-tag="semua">✕ Hapus Filter</button>
        </div>
      ` : ""}

      <!-- Baris Kontrol Forum Rapi (Tanpa #semua di Beranda!) -->
      <div class="forum-controls-row">
        <div class="home-nav-tabs" style="margin-bottom:0;border-bottom:none;padding-bottom:0">
          <button class="home-tab-btn ${appState.activeHomeTab === "unanswered" ? "active" : ""}" data-action="set-home-tab" data-tab="unanswered">
            ${renderIcon("sparkles", { size: 14 })} Butuh Solusi Tutor <span class="home-tab-badge">${openQuestions.length}</span>
          </button>
          <button class="home-tab-btn ${appState.activeHomeTab === "my_revisions" ? "active" : ""}" data-action="set-home-tab" data-tab="my_revisions">
            ${renderIcon("alertTriangle", { size: 14 })} Perlu Revisi Dosen <span class="home-tab-badge" style="${myRevisionsNeeded.length > 0 ? "background:var(--warnSoft);color:var(--warn)" : ""}">${myRevisionsNeeded.length}</span>
          </button>
          <button class="home-tab-btn ${appState.activeHomeTab === "all" ? "active" : ""}" data-action="set-home-tab" data-tab="all">
            ${renderIcon("messageSquare", { size: 14 })} Semua Diskusi Forum <span class="home-tab-badge">${appState.questions.length}</span>
          </button>
        </div>

        <div class="forum-search-box">
          ${renderIcon("search", { size: 15, color: "var(--textFaint)" })}
          <input id="search-input" type="text" placeholder="Cari pertanyaan untuk Anda bantu jawab..." value="${escapeAttr(appState.search)}" />
        </div>
      </div>

      ${contentHtml}
    </div>`;
}

/* ==================================================================
   Halaman Utama Dosen & Tutor Pembimbing (Verifikator) - Desain Rapi
   ================================================================== */
function renderHomeDosen(user) {
  const pendingQueue = [];
  const revisionQueue = [];
  const verifiedList = [];

  appState.questions.forEach(q => {
    q.answers.forEach(a => {
      if (a.verificationStatus === "pending") pendingQueue.push({ question: q, answer: a });
      else if (a.verificationStatus === "needs_revision") revisionQueue.push({ question: q, answer: a });
      else if (a.verificationStatus === "verified") verifiedList.push({ question: q, answer: a });
    });
  });

  const solvedQuestions = appState.questions.filter(q => q.status === "solved");
  let contentHtml = "";

  if (appState.activeHomeTab === "pending_queue") {
    if (pendingQueue.length === 0) {
      contentHtml = `<div class="empty-state">Tidak ada antrean jawaban yang menunggu verifikasi saat ini. Semua jawaban sudah ditinjau!</div>`;
    } else {
      contentHtml = `
        <div style="margin-bottom:14px;font-size:13.5px;color:var(--textMuted)">
          Antrean jawaban tutor yang menunggu evaluasi dan pengesahan akademik:
        </div>
        <div class="question-list">
          ${pendingQueue.map(({ question, answer }) => `
            <div class="question-card" style="border-left:4px solid var(--accent);cursor:default">
              <div class="question-body">
                <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;flex-wrap:wrap">
                  <span class="verification-badge pending">${renderIcon("sparkles", { size: 12 })} Belum Diverifikasi</span>
                  <span style="font-size:12.5px;color:var(--textMuted)">Pertanyaan: <strong>${escapeHtml(question.title)}</strong></span>
                  <span class="meta-fill"></span>
                  <span style="font-size:12px;color:var(--textFaint)">Oleh Tutor: ${escapeHtml(answer.author)}</span>
                </div>
                <p style="font-size:13.5px;color:var(--text);margin:8px 0 10px;line-height:1.5">${escapeHtml(answer.body)}</p>
                ${answer.code ? `<div style="margin-bottom:12px">${renderCodeBlock(answer.code, answer.codeLang)}</div>` : ""}
                <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px">
                  <button class="btn-primary" data-action="dosen-verify" data-qid="${escapeAttr(question.id)}" data-aid="${escapeAttr(answer.id)}" style="background:var(--success);font-size:12.5px;padding:7px 14px">
                    ${renderIcon("checkCircle", { size: 14 })} Sahkan &amp; Verifikasi
                  </button>
                  <button class="btn-outline" data-action="dosen-request-revision" data-qid="${escapeAttr(question.id)}" data-aid="${escapeAttr(answer.id)}" style="border-color:var(--warn);color:var(--warn);font-size:12.5px;padding:7px 14px">
                    ${renderIcon("alertTriangle", { size: 14 })} Minta Revisi Tutor
                  </button>
                  <button class="btn-outline" data-action="open-question" data-id="${escapeAttr(question.id)}" style="font-size:12.5px;padding:7px 14px">
                    Lihat Thread Penuh
                  </button>
                </div>
              </div>
            </div>
          `).join("")}
        </div>
      `;
    }
  } else if (appState.activeHomeTab === "dosen_revisions") {
    if (revisionQueue.length === 0) {
      contentHtml = `<div class="empty-state">Tidak ada jawaban yang sedang berada di siklus revisi.</div>`;
    } else {
      contentHtml = `
        <div style="margin-bottom:14px;font-size:13.5px;color:var(--textMuted)">
          Jawaban yang sedang dikembalikan kepada tutor disertai catatan kesalahan (menunggu revisi):
        </div>
        <div class="question-list">
          ${revisionQueue.map(({ question, answer }) => `
            <div class="question-card" style="border-left:4px solid var(--warn);cursor:default">
              <div class="question-body">
                <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px">
                  <span class="verification-badge needs_revision">${renderIcon("alertTriangle", { size: 12 })} Menunggu Revisi Tutor</span>
                  <span style="font-size:12.5px;color:var(--textMuted)">Pertanyaan: <strong>${escapeHtml(question.title)}</strong></span>
                </div>
                <div class="revision-note-box" style="margin:8px 0 10px">
                  <div class="revision-note-header">${renderIcon("alertTriangle", { size: 13 })} Catatan Koreksi yang Dikirimkan:</div>
                  <div>${escapeHtml(answer.revisionNote || "")}</div>
                </div>
                <button class="btn-outline" data-action="open-question" data-id="${escapeAttr(question.id)}" style="font-size:12.5px;padding:6px 12px">
                  Buka Thread
                </button>
              </div>
            </div>
          `).join("")}
        </div>
      `;
    }
  } else {
    const displayedList = getFilteredQuestions();

    contentHtml = `
      <div class="question-list">${displayedList.length === 0 ? `<div class="empty-state">Tidak ada pertanyaan yang cocok.</div>` : displayedList.map(renderQuestionCard).join("")}</div>
    `;
  }

  return `
    <div>
      <!-- Header Workspace Dosen -->
      <div class="home-header" style="margin-bottom:20px">
        <h1 style="margin:0 0 4px;font-size:24px;font-weight:700;color:var(--text)">Halo, ${escapeHtml(user.name)}</h1>
        <p style="margin:0;font-size:13.5px;color:var(--textMuted)">Panel Verifikasi Akademik <strong>${escapeHtml(user.roleLabel)}</strong> (${escapeHtml(user.kelas || "FST UIN Jakarta")}). Tinjau usulan solusi koding dari peer tutor, pandu perbaikan, dan sahkan solusi resmi.</p>
      </div>

      <!-- 4 Stat Cards Bergaya Gambar 2 -->
      <div class="stat-grid">
        <div class="stat-card">
          <div class="stat-card-header">
            <span class="stat-card-label">Antrean Tinjauan (Pending)</span>
            <div class="stat-card-icon blue">${renderIcon("shieldCheck", { size: 18 })}</div>
          </div>
          <div class="stat-card-val" style="color:var(--accent)">${pendingQueue.length}</div>
          <div class="stat-card-desc">Jawaban tutor menunggu verifikasi</div>
        </div>

        <div class="stat-card">
          <div class="stat-card-header">
            <span class="stat-card-label">Menunggu Revisi Tutor</span>
            <div class="stat-card-icon yellow">${renderIcon("alertTriangle", { size: 18 })}</div>
          </div>
          <div class="stat-card-val" style="${revisionQueue.length > 0 ? "color:var(--warn)" : ""}">${revisionQueue.length}</div>
          <div class="stat-card-desc">Dalam siklus perbaikan kode</div>
        </div>

        <div class="stat-card">
          <div class="stat-card-header">
            <span class="stat-card-label">Solusi Disahkan Dosen</span>
            <div class="stat-card-icon green">${renderIcon("checkCircle", { size: 18 })}</div>
          </div>
          <div class="stat-card-val" style="color:var(--success)">${verifiedList.length}</div>
          <div class="stat-card-desc">Solusi resmi tervalidasi</div>
        </div>

        <div class="stat-card">
          <div class="stat-card-header">
            <span class="stat-card-label">Pertanyaan Terselesaikan</span>
            <div class="stat-card-icon purple">${renderIcon("messageSquare", { size: 18 })}</div>
          </div>
          <div class="stat-card-val">${solvedQuestions.length}/${appState.questions.length}</div>
          <div class="stat-card-desc">Thread forum tuntas ditangani</div>
        </div>
      </div>

      <!-- Banner Filter Topik Aktif (Jika filter dipilih dari Sidebar Kiri) -->
      ${appState.activeTag ? `
        <div class="active-tag-banner">
          <span>Menampilkan topik: <strong>#${escapeHtml(appState.activeTag)}</strong></span>
          <button class="clear-tag-btn" data-action="sidebar-set-tag" data-tag="semua">✕ Hapus Filter</button>
        </div>
      ` : ""}

      <!-- Baris Kontrol Forum Rapi (Tanpa #semua di Beranda!) -->
      <div class="forum-controls-row">
        <div class="home-nav-tabs" style="margin-bottom:0;border-bottom:none;padding-bottom:0">
          <button class="home-tab-btn ${appState.activeHomeTab === "pending_queue" ? "active" : ""}" data-action="set-home-tab" data-tab="pending_queue">
            ${renderIcon("shieldCheck", { size: 14 })} Antrean Verifikasi <span class="home-tab-badge">${pendingQueue.length}</span>
          </button>
          <button class="home-tab-btn ${appState.activeHomeTab === "dosen_revisions" ? "active" : ""}" data-action="set-home-tab" data-tab="dosen_revisions">
            ${renderIcon("alertTriangle", { size: 14 })} Siklus Revisi <span class="home-tab-badge">${revisionQueue.length}</span>
          </button>
          <button class="home-tab-btn ${appState.activeHomeTab === "all" ? "active" : ""}" data-action="set-home-tab" data-tab="all">
            ${renderIcon("messageSquare", { size: 14 })} Semua Diskusi Forum <span class="home-tab-badge">${appState.questions.length}</span>
          </button>
        </div>

        <div class="forum-search-box">
          ${renderIcon("search", { size: 15, color: "var(--textFaint)" })}
          <input id="search-input" type="text" placeholder="Cari pertanyaan di forum..." value="${escapeAttr(appState.search)}" />
        </div>
      </div>

      ${contentHtml}
    </div>`;
}

/* ==================================================================
   Halaman Utama Admin Prodi (Sistem: Monitoring Konten, Role & Audit - Point 1 & 2)
   ================================================================== */
function renderHomeAdmin(user) {
  const totalAllQuestions = appState.questions.length;
  const totalAnswers = appState.questions.reduce((acc, q) => acc + q.answers.length, 0);

  // Filter topik & pencarian aktif untuk sinkronisasi metrik real-time (Point 1)
  const activeTag = appState.activeTag ? appState.activeTag.toLowerCase() : null;
  const baseQuestions = appState.questions.filter(q => {
    if (activeTag && !(q.tags || []).some(t => t.toLowerCase() === activeTag)) return false;
    if (appState.search && !q.title.toLowerCase().includes(appState.search.trim().toLowerCase())) return false;
    return true;
  });

  const totalQuestions = baseQuestions.length;
  const openQuestions = baseQuestions.filter(q => q.status === "open" || q.answers.length === 0);
  const pendingQuestions = baseQuestions.filter(q => (q.status === "answered" || q.answers.some(a => a.verificationStatus === "pending" || a.verificationStatus === "needs_revision")) && q.status !== "solved");
  const solvedQuestions = baseQuestions.filter(q => q.status === "solved");

  let tabBodyHtml = "";

  if (appState.adminActiveTab === "roles") {
    // TAB KELOLA ROLE & PENGGUNA (POINT 1)
    const pendingTutors = appState.users.filter(u => u.role === "tutor" && u.tutorStatus === "pending_verification");

    tabBodyHtml = `
      <div style="background:var(--panel);border:1px solid var(--border);border-radius:14px;padding:20px;box-shadow:var(--shadow)">
        ${pendingTutors.length > 0 ? `
          <div style="background:var(--accentYellowSoft);border:1px solid rgba(245,158,11,0.4);border-radius:12px;padding:14px 18px;margin-bottom:18px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap">
            <div style="display:flex;align-items:center;gap:12px">
              ${renderIcon("sparkles", { size: 22, color: "var(--accentYellowText)" })}
              <div>
                <strong style="color:var(--accentYellowText);font-size:14px">Antrean Verifikasi Calon Peer Tutor (${pendingTutors.length} Pendaftar Baru)</strong>
                <div style="font-size:12px;color:var(--textMuted)">Mahasiswa yang mendaftar sebagai Peer Tutor membutuhkan persetujuan Anda sebelum dapat aktif mengampu bimbingan belajar coding.</div>
              </div>
            </div>
          </div>
        ` : ""}

        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;flex-wrap:wrap;gap:10px">
          <div>
            <h3 style="margin:0 0 4px;font-size:16px;font-weight:700">Manajemen Role &amp; Otoritas Pengguna</h3>
            <p style="margin:0;font-size:12.5px;color:var(--textMuted)">Admin berwenang memverifikasi calon tutor, memberi hak peran, mengubah peran, atau mencabut peran dengan alasan tertulis.</p>
          </div>
          <span style="font-size:12px;color:var(--textMuted)">Akun baru mendaftar sendiri, lalu Anda ubah perannya di sini.</span>
        </div>

        <div class="table-responsive">
          <table class="admin-table">
            <thead>
              <tr>
                <th style="width:220px">Pengguna / Identitas</th>
                <th style="width:160px">NIM / NIP &amp; Kelas</th>
                <th style="width:170px">Peran Saat Ini</th>
                <th style="width:140px">Status</th>
                <th style="text-align:right">Aksi Administrator</th>
              </tr>
            </thead>
            <tbody>
              ${appState.users.map(u => {
                const isTutor = u.role === "tutor";
                const isAdmin = u.role === "admin";
                const isPendingTutor = isTutor && u.tutorStatus === "pending_verification";

                let statusBadge = `
                  <span style="display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:600;color:var(--success)">
                    <span style="width:7px;height:7px;border-radius:50%;background:var(--success)"></span> Aktif
                  </span>
                `;
                if (isPendingTutor) {
                  statusBadge = `
                    <span class="verification-badge pending" style="font-size:11.5px;padding:3px 8px">
                      ${renderIcon("sparkles", { size: 11 })} Menunggu Verifikasi
                    </span>
                  `;
                }

                let adminActions = "";
                if (isPendingTutor) {
                  adminActions = `
                    <button class="btn-primary" data-action="admin-approve-tutor" data-uid="${escapeAttr(u.id)}" style="padding:5px 10px;font-size:11.5px;background:var(--success)" title="Verifikasi dan aktifkan akun tutor ini">
                      ${renderIcon("checkCircle", { size: 12 })} Setujui Tutor
                    </button>
                    <button class="btn-outline" data-action="admin-reject-tutor" data-uid="${escapeAttr(u.id)}" style="padding:5px 10px;font-size:11.5px;border-color:var(--danger);color:var(--danger)" title="Tolak pendaftaran akun tutor">
                      ${renderIcon("x", { size: 12 })} Tolak
                    </button>
                  `;
                } else {
                  adminActions = `
                    ${u.id !== user.id ? `<button class="btn-outline" data-action="admin-assign-role" data-uid="${escapeAttr(u.id)}" style="padding:5px 10px;font-size:11.5px" title="Beri atau ubah peran pengguna">
                      ${renderIcon("edit3", { size: 12 })} Ubah Peran
                    </button>` : `<span style="font-size:12px;color:var(--textMuted)">Akun Anda</span>`}
                    ${isTutor ? `
                      <button class="btn-yellow" data-action="admin-revoke-role" data-uid="${escapeAttr(u.id)}" style="padding:5px 10px;font-size:11.5px" title="Cabut status tutor dengan alasan wajib">
                        ${renderIcon("alertTriangle", { size: 12 })} Cabut Status Tutor
                      </button>
                    ` : ""}
                    ${!isAdmin ? `
                      <button class="btn-outline" data-action="admin-delete-user" data-uid="${escapeAttr(u.id)}" style="padding:5px 10px;font-size:11.5px;border-color:var(--danger);color:var(--danger)" title="Hapus akun dengan alasan">
                        ${renderIcon("x", { size: 12 })} Hapus
                      </button>
                    ` : ""}
                  `;
                }

                return `
                  <tr>
                    <td>
                      <div style="display:flex;align-items:center;gap:10px">
                        <div class="avatar ${u.role}" style="width:32px;height:32px;font-size:11px">${u.avatarText || "US"}</div>
                        <div>
                          <strong style="color:var(--text);font-size:13px">${escapeHtml(u.name)}</strong>
                          <div style="font-size:11.5px;color:var(--textMuted)">${escapeHtml(u.email || "")}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div style="font-weight:600;font-size:12.5px">${escapeHtml(u.nimNip)}</div>
                      <div style="font-size:11.5px;color:var(--textMuted)">${escapeHtml(u.kelas || "-")}</div>
                    </td>
                    <td>
                      <span class="badge-role ${u.role}">${escapeHtml(u.roleLabel)}</span>
                    </td>
                    <td>
                      ${statusBadge}
                    </td>
                    <td style="text-align:right">
                      <div style="display:inline-flex;gap:6px;flex-wrap:wrap;justify-content:flex-end">
                        ${adminActions}
                      </div>
                    </td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  } else if (appState.adminActiveTab === "audit") {
    // TAB AUDIT TRAIL LOG SISTEM DENGAN 3 SUB-MENU (SESUAI PERMINTAAN USER)
    const activeSubTab = appState.adminAuditSubTab || "user_auth";
    const currentActionFilter = appState.adminAuditActionFilter || "all";
    const currentUserFilter = appState.adminAuditUserFilter || "all";

    // Hitung counter untuk masing-masing 3 sub-menu
    const countUserAuth = appState.auditLogs.filter(l => getLogCategory(l) === "user_auth").length;
    const countForum = appState.auditLogs.filter(l => getLogCategory(l) === "forum_academic").length;
    const countBimbingan = appState.auditLogs.filter(l => getLogCategory(l) === "bimbingan_les").length;

    // Filter log berdasarkan sub-menu aktif
    let categoryLogs = appState.auditLogs.filter(l => getLogCategory(l) === activeSubTab);

    // Filter pengguna
    if (currentUserFilter !== "all") {
      categoryLogs = categoryLogs.filter(l => l.user === currentUserFilter);
    }

    // Filter aksi spesifik sub-menu
    let filteredLogs = categoryLogs;
    if (currentActionFilter !== "all") {
      filteredLogs = categoryLogs.filter(l => {
        const act = l.action;
        if (activeSubTab === "user_auth") {
          if (currentActionFilter === "login_session") return act === "LOGIN" || act === "LOGOUT";
          if (currentActionFilter === "add_user") return act === "TAMBAH_AKUN" || act === "DAFTAR_TUTOR";
          if (currentActionFilter === "role_change") return ["UBAH_ROLE", "CABUT_ROLE_TUTOR", "VERIFIKASI_TUTOR", "TOLAK_TUTOR"].includes(act);
          if (currentActionFilter === "delete_user") return act === "HAPUS_AKUN";
        } else if (activeSubTab === "forum_academic") {
          if (currentActionFilter === "questions") return act === "AJUKAN_PERTANYAAN" || act === "PERTANYAAN_LANJUTAN";
          if (currentActionFilter === "answers") return act === "KIRIM_JAWABAN";
          if (currentActionFilter === "verifications") return act === "VERIFIKASI_SOLUSI" || act === "TANDAI_SOLUSI";
          if (currentActionFilter === "revisions") return act === "MINTA_REVISI" || act === "KIRIM_REVISI";
          if (currentActionFilter === "ratings") return act === "RATING_BINTANG" || act === "TRAKTIR_TUTOR";
          if (currentActionFilter === "moderation") return act === "MODERASI_HAPUS_PERTANYAAN";
        } else if (activeSubTab === "bimbingan_les") {
          if (currentActionFilter === "req_bimbingan") return act === "REQUEST_BIMBINGAN" || act === "AJUKAN_BIMBINGAN";
          if (currentActionFilter === "set_jadwal") return act === "TETAPKAN_JADWAL_BIMBINGAN";
          if (currentActionFilter === "done_bimbingan") return act === "SELESAI_BIMBINGAN";
          if (currentActionFilter === "cancel_bimbingan") return act === "BATAL_BIMBINGAN";
        }
        return true;
      });
    }

    // Opsi filter aksi dinamis berdasarkan sub-menu
    let actionFilterOptionsHtml = "";
    let subMenuDesc = "";
    if (activeSubTab === "user_auth") {
      subMenuDesc = "Rekam jejak aktivitas sesi login pengguna, pendaftaran akun baru, perubahan/pencabutan peran tutor, dan penghapusan akun.";
      actionFilterOptionsHtml = `
        <option value="all" ${currentActionFilter === "all" ? "selected" : ""}>Semua Aksi Akun (${countUserAuth} Log)</option>
        <option value="login_session" ${currentActionFilter === "login_session" ? "selected" : ""}>Masuk &amp; Keluar Sesi</option>
        <option value="add_user" ${currentActionFilter === "add_user" ? "selected" : ""}>Pendaftaran Akun Baru</option>
        <option value="role_change" ${currentActionFilter === "role_change" ? "selected" : ""}>Perubahan Peran &amp; Cabut Tutor</option>
        <option value="delete_user" ${currentActionFilter === "delete_user" ? "selected" : ""}>Penghapusan Akun</option>
      `;
    } else if (activeSubTab === "forum_academic") {
      subMenuDesc = "Rekam jejak forum koding: pengajuan pertanyaan, pengiriman jawaban tutor, verifikasi dosen, catatan revisi, rating bintang, dan moderasi.";
      actionFilterOptionsHtml = `
        <option value="all" ${currentActionFilter === "all" ? "selected" : ""}>Semua Aktivitas Forum (${countForum} Log)</option>
        <option value="questions" ${currentActionFilter === "questions" ? "selected" : ""}>Pertanyaan Diajukan</option>
        <option value="answers" ${currentActionFilter === "answers" ? "selected" : ""}>Jawaban Tutor Masuk</option>
        <option value="verifications" ${currentActionFilter === "verifications" ? "selected" : ""}>Verifikasi Sah Dosen</option>
        <option value="revisions" ${currentActionFilter === "revisions" ? "selected" : ""}>Catatan Revisi &amp; Koreksi</option>
        <option value="ratings" ${currentActionFilter === "ratings" ? "selected" : ""}>Rating Bintang &amp; Traktiran</option>
        <option value="moderation" ${currentActionFilter === "moderation" ? "selected" : ""}>Moderasi Pertanyaan</option>
      `;
    } else {
      subMenuDesc = "Rekam jejak layanan bimbingan belajar coding 1-on-1: permohonan bimbingan penanya, penetapan jadwal resmi & Google Meet tutor, dan penyelesaian sesi.";
      actionFilterOptionsHtml = `
        <option value="all" ${currentActionFilter === "all" ? "selected" : ""}>Semua Log Bimbingan (${countBimbingan} Log)</option>
        <option value="req_bimbingan" ${currentActionFilter === "req_bimbingan" ? "selected" : ""}>Permohonan Bimbingan Masuk</option>
        <option value="set_jadwal" ${currentActionFilter === "set_jadwal" ? "selected" : ""}>Penetapan Jadwal Tutor</option>
        <option value="done_bimbingan" ${currentActionFilter === "done_bimbingan" ? "selected" : ""}>Sesi Selesai Dibimbing</option>
        <option value="cancel_bimbingan" ${currentActionFilter === "cancel_bimbingan" ? "selected" : ""}>Pembatalan Sesi Bimbingan</option>
      `;
    }

    const userOptions = [
      `<option value="all" ${currentUserFilter === "all" ? "selected" : ""}>Semua Pengguna</option>`,
      ...appState.users.map(u => `<option value="${escapeAttr(u.name)}" ${currentUserFilter === u.name ? "selected" : ""}>${escapeHtml(u.name)} (${escapeHtml(u.roleLabel)})</option>`)
    ].join("");

    tabBodyHtml = `
      <div style="background:var(--panel);border:1px solid var(--border);border-radius:14px;padding:22px;box-shadow:var(--shadow)">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;flex-wrap:wrap;gap:12px">
          <div>
            <h3 style="margin:0 0 4px;font-size:16.5px;font-weight:700">Audit Trail &amp; Rekam Jejak Sistem</h3>
            <p style="margin:0;font-size:12.5px;color:var(--textMuted)">${subMenuDesc}</p>
          </div>
          <span style="font-size:12px;background:var(--panelAlt);padding:6px 12px;border-radius:8px;border:1px solid var(--border);color:var(--textMuted)">
            Total <strong>${appState.auditLogs.length}</strong> Entri Log
          </span>
        </div>

        <!-- 3 SUB-MENU AUDIT TRAIL (SESUAI PERMINTAAN USER) -->
        <div class="audit-subtabs-nav">
          <button class="btn-subtab ${activeSubTab === "user_auth" ? "active" : ""}" data-action="set-audit-subtab" data-subtab="user_auth">
            ${renderIcon("user", { size: 14 })} 1. Log Pengguna &amp; Akun (${countUserAuth})
          </button>
          <button class="btn-subtab ${activeSubTab === "forum_academic" ? "active" : ""}" data-action="set-audit-subtab" data-subtab="forum_academic">
            ${renderIcon("messageSquare", { size: 14 })} 2. Log Diskusi &amp; Verifikasi Forum (${countForum})
          </button>
          <button class="btn-subtab ${activeSubTab === "bimbingan_les" ? "active" : ""}" data-action="set-audit-subtab" data-subtab="bimbingan_les">
            ${renderIcon("calendar", { size: 14 })} 3. Log Bimbingan Belajar Coding (${countBimbingan})
          </button>
        </div>

        <!-- Filter Bar Interaktif: Pilihan Aksi & Pilihan Pengguna -->
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:16px;background:var(--panelAlt);padding:10px 14px;border-radius:10px;border:1px solid var(--border)">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <label style="font-size:12px;font-weight:700;color:var(--textMuted)">Filter Aksi:</label>
            <select id="admin-audit-action-select" style="padding:6px 10px;border-radius:8px;font-size:12.5px;background:var(--panel);color:var(--text);border:1px solid var(--border)">
              ${actionFilterOptionsHtml}
            </select>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <label style="font-size:12px;font-weight:700;color:var(--textMuted)">Filter Pengguna:</label>
            <select id="admin-audit-user-select" style="padding:6px 10px;border-radius:8px;font-size:12.5px;background:var(--panel);color:var(--text);border:1px solid var(--border)">
              ${userOptions}
            </select>
          </div>
        </div>

        <div class="table-responsive">
          <table class="admin-table">
            <thead>
              <tr>
                <th style="width:130px">Waktu</th>
                <th style="width:190px">Aktor / Pengguna</th>
                <th style="width:170px">Aksi Sistem</th>
                <th>Rincian Aktivitas / Alasan Audit Trail</th>
              </tr>
            </thead>
            <tbody>
              ${filteredLogs.length === 0 ? `
                <tr><td colspan="4" style="text-align:center;padding:28px;color:var(--textMuted)">Belum ada rekaman log untuk filter ini.</td></tr>
              ` : filteredLogs.map(log => {
                let badgeClass = "badge-role penanya";
                if (log.action.includes("VERIFIKASI") || log.action.includes("SAH")) badgeClass = "badge-role dosen";
                else if (log.action.includes("REVISI") || log.action.includes("CABUT")) badgeClass = "badge-role tutor";
                else if (log.action.includes("AJUKAN") || log.action.includes("TAMBAH") || log.action.includes("LOGIN") || log.action.includes("GANTI")) badgeClass = "badge-role admin";
                
                return `
                  <tr>
                    <td style="color:var(--textFaint);font-size:12px;font-family:var(--font-mono)">${escapeHtml(log.time)}</td>
                    <td>
                      <strong style="color:var(--text);font-size:13px">${escapeHtml(log.user)}</strong>
                      <div style="font-size:11.5px;color:var(--textMuted)">${escapeHtml(log.role)}</div>
                    </td>
                    <td>
                      <span class="${badgeClass}">${escapeHtml(log.action)}</span>
                    </td>
                    <td style="color:var(--text);line-height:1.45;font-size:13px">
                      ${escapeHtml(log.detail)}
                    </td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  } else {
    // TAB DASHBOARD FORUM & MONITORING PERTANYAAN (POINT 2)
    const contentFilter = appState.adminContentFilter || "all";
    let listQuestions = baseQuestions;
    if (contentFilter === "open") listQuestions = openQuestions;
    else if (contentFilter === "pending") listQuestions = pendingQuestions;
    else if (contentFilter === "solved") listQuestions = solvedQuestions;

    let emptyMessage = "Tidak ada pertanyaan yang sesuai dengan filter ini.";
    let emptyCta = "";
    if (appState.activeTag) {
      if (totalQuestions === 0) {
        emptyMessage = `Belum ada pertanyaan koding yang menggunakan topik <strong>#${escapeHtml(appState.activeTag)}</strong>.`;
        emptyCta = `<div style="margin-top:12px"><button class="btn-primary" data-action="sidebar-set-tag" data-tag="semua" style="padding:6px 14px;font-size:12px">Tampilkan Seluruh Topik (${totalAllQuestions} Pertanyaan)</button></div>`;
      } else if (contentFilter === "open") {
        emptyMessage = `Semua pertanyaan bertopik <strong>#${escapeHtml(appState.activeTag)}</strong> sudah memiliki usulan solusi koding dari tutor (0 belum dijawab). Silakan periksa tab <strong>Menunggu Pengesahan (${pendingQuestions.length})</strong> atau <strong>Selesai (${solvedQuestions.length})</strong>.`;
        emptyCta = `<div style="margin-top:12px"><button class="btn-primary" data-action="set-admin-content-filter" data-filter="all" style="padding:6px 14px;font-size:12px">Lihat Semua Topik #${escapeHtml(appState.activeTag)} (${totalQuestions})</button></div>`;
      } else if (contentFilter === "pending") {
        emptyMessage = `Tidak ada pertanyaan bertopik <strong>#${escapeHtml(appState.activeTag)}</strong> yang sedang menunggu pengesahan verifikasi dosen saat ini.`;
        emptyCta = `<div style="margin-top:12px"><button class="btn-primary" data-action="set-admin-content-filter" data-filter="all" style="padding:6px 14px;font-size:12px">Lihat Semua Topik #${escapeHtml(appState.activeTag)} (${totalQuestions})</button></div>`;
      } else if (contentFilter === "solved") {
        emptyMessage = `Belum ada solusi koding bertopik <strong>#${escapeHtml(appState.activeTag)}</strong> yang disahkan secara resmi oleh dosen.`;
        emptyCta = `<div style="margin-top:12px"><button class="btn-primary" data-action="set-admin-content-filter" data-filter="all" style="padding:6px 14px;font-size:12px">Lihat Semua Topik #${escapeHtml(appState.activeTag)} (${totalQuestions})</button></div>`;
      }
    } else {
      if (contentFilter === "open") {
        emptyMessage = `Luar biasa! Tidak ada pertanyaan yang belum dijawab. Seluruh thread diskusi telah memiliki solusi usulan dari peer tutor.`;
      } else if (contentFilter === "pending") {
        emptyMessage = `Antrean bersih! Tidak ada jawaban tutor yang sedang menunggu verifikasi dosen saat ini.`;
      } else if (contentFilter === "solved") {
        emptyMessage = `Belum ada pertanyaan dengan status terverifikasi tuntas.`;
      }
    }

    tabBodyHtml = `
      <div>
        <!-- 3 KARTU METRIK UTAMA (BIRU, KUNING, PUTIH) - POINT 2 -->
        <div class="admin-metric-grid">
          <!-- 1. KUNING: Belum Dijawab -->
          <div class="admin-metric-card yellow">
            <div style="display:flex;align-items:center;justify-content:space-between">
              <span class="admin-metric-title">Belum Dijawab (Open)</span>
              ${renderIcon("sparkles", { size: 20, color: "var(--accentYellowText)" })}
            </div>
            <div class="admin-metric-num">${openQuestions.length}</div>
            <div class="admin-metric-desc">${appState.activeTag ? `Pertanyaan #${escapeHtml(appState.activeTag)} butuh solusi tutor` : `Pertanyaan butuh solusi koding dari Peer Tutor`}</div>
          </div>

          <!-- 2. BIRU: Menunggu Verifikasi Dosen -->
          <div class="admin-metric-card blue">
            <div style="display:flex;align-items:center;justify-content:space-between">
              <span class="admin-metric-title">Menunggu Pengesahan (Pending)</span>
              ${renderIcon("messageSquare", { size: 20, color: "var(--accent)" })}
            </div>
            <div class="admin-metric-num">${pendingQuestions.length}</div>
            <div class="admin-metric-desc">${appState.activeTag ? `Jawaban #${escapeHtml(appState.activeTag)} butuh pengesahan dosen` : `Jawaban tutor telah masuk, butuh pengesahan Dosen`}</div>
          </div>

          <!-- 3. PUTIH: Solusi Terverifikasi -->
          <div class="admin-metric-card white">
            <div style="display:flex;align-items:center;justify-content:space-between">
              <span class="admin-metric-title">Pertanyaan Selesai (Solved)</span>
              ${renderIcon("checkCircle", { size: 20, color: "var(--success)" })}
            </div>
            <div class="admin-metric-num" style="color:var(--success)">${solvedQuestions.length}</div>
            <div class="admin-metric-desc">${appState.activeTag ? `Solusi #${escapeHtml(appState.activeTag)} sudah disahkan` : `Sudah disahkan penanya, dosen, atau admin`}</div>
          </div>
        </div>

        <!-- Filter Sub-Tabs Pertanyaan -->
        <div style="background:var(--panel);border:1px solid var(--border);border-radius:14px;padding:20px;box-shadow:var(--shadow)">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;flex-wrap:wrap;gap:10px">
            <div>
              <h3 style="margin:0 0 4px;font-size:16px;font-weight:700">Monitoring &amp; Moderasi Konten Pertanyaan</h3>
              <p style="margin:0;font-size:12.5px;color:var(--textMuted)">Pantau seluruh thread diskusi mahasiswa dan kelola kepatuhan konten akademik.</p>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <button class="home-tab-btn ${contentFilter === "all" ? "active" : ""}" data-action="set-admin-content-filter" data-filter="all">
                Semua (${totalQuestions})
              </button>
              <button class="home-tab-btn ${contentFilter === "open" ? "active" : ""}" data-action="set-admin-content-filter" data-filter="open">
                Belum Dijawab (${openQuestions.length})
              </button>
              <button class="home-tab-btn ${contentFilter === "pending" ? "active" : ""}" data-action="set-admin-content-filter" data-filter="pending">
                Menunggu Pengesahan (${pendingQuestions.length})
              </button>
              <button class="home-tab-btn ${contentFilter === "solved" ? "active" : ""}" data-action="set-admin-content-filter" data-filter="solved">
                Selesai (${solvedQuestions.length})
              </button>
            </div>
          </div>

          ${appState.activeTag ? `
            <div style="margin-bottom:14px;display:flex;align-items:center;gap:8px">
              <span style="font-size:12.5px;color:var(--textMuted)">Filter Topik Aktif:</span>
              <span class="sidebar-tag-item active" style="width:auto;display:inline-flex;padding:3px 10px">#${escapeHtml(appState.activeTag)}</span>
              <button class="btn-outline" data-action="sidebar-set-tag" data-tag="semua" style="padding:2px 8px;font-size:11.5px">Hapus Filter</button>
            </div>
          ` : ""}

          <div class="table-responsive">
            <table class="admin-table">
              <thead>
                <tr>
                  <th>Judul Pertanyaan &amp; Tag</th>
                  <th style="width:170px">Penanya &amp; Waktu</th>
                  <th style="width:110px">Jawaban</th>
                  <th style="width:180px">Status Verifikasi</th>
                  <th style="text-align:right;width:160px">Aksi</th>
                </tr>
              </thead>
              <tbody>
                ${listQuestions.length === 0 ? `
                  <tr>
                    <td colspan="5" style="text-align:center;padding:34px 20px;color:var(--textMuted)">
                      <div style="max-width:540px;margin:0 auto;line-height:1.6;font-size:13px">
                        ${emptyMessage}
                        ${emptyCta}
                      </div>
                    </td>
                  </tr>
                ` : listQuestions.map(q => {
                  return `
                    <tr>
                      <td>
                        <strong style="color:var(--text);font-size:13.5px">${escapeHtml(q.title)}</strong>
                        <div style="display:flex;gap:4px;margin-top:4px">
                          ${q.tags.map(t => `<span class="meta-tag">#${escapeHtml(t)}</span>`).join(" ")}
                        </div>
                      </td>
                      <td>
                        <div style="font-weight:600;font-size:12.5px">${escapeHtml(q.author)}</div>
                        <div style="font-size:11.5px;color:var(--textFaint)">${escapeHtml(q.createdAt)}</div>
                      </td>
                      <td>
                        <span style="font-size:12.5px;font-family:var(--font-mono);font-weight:700">${q.answers.length}</span> usulan
                      </td>
                      <td>
                        ${renderStatusBadge(statusTampil(q))}
                      </td>
                      <td style="text-align:right">
                        <div style="display:inline-flex;gap:6px">
                          <button class="btn-outline" data-action="open-question" data-id="${escapeAttr(q.id)}" style="padding:5px 9px;font-size:11.5px">
                            Lihat
                          </button>
                          <button class="btn-outline" data-action="admin-delete-question" data-qid="${escapeAttr(q.id)}" style="padding:5px 9px;font-size:11.5px;border-color:var(--danger);color:var(--danger)">
                            Hapus
                          </button>
                        </div>
                      </td>
                    </tr>
                  `;
                }).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  let sectionSubtitle = "Pantau status pertanyaan forum, kelola otoritas peran pengguna, dan awasi integritas audit trail.";
  if (appState.adminActiveTab === "roles") {
    sectionSubtitle = "Manajemen Pengguna & Otoritas: Berikan hak akses, ubah peran, atau cabut status tutor disertai alasan tertulis.";
  } else if (appState.adminActiveTab === "audit") {
    sectionSubtitle = "Audit Trail & Log Aktivitas: Rekam jejak digital mencatat setiap perubahan peran, verifikasi solusi, dan aktivitas akun.";
  } else {
    sectionSubtitle = "Monitoring Konten Forum: Pantau pertanyaan masuk, status verifikasi solusi dosen, dan moderasi diskusi mahasiswa.";
  }

  return `
    <div>
      <div class="home-header" style="margin-bottom:20px">
        <h1 style="margin:0 0 4px;font-size:24px;font-weight:700;color:var(--text)">Pusat Kendali Administrator Prodi TI</h1>
        <p style="margin:0;font-size:13.5px;color:var(--textMuted)">${sectionSubtitle}</p>
      </div>

      ${tabBodyHtml}
    </div>
  `;
}

function renderHome() {
  const currentUser = getCurrentUser();
  if (currentUser.role === "penanya") return renderHomeTutee(currentUser);
  if (currentUser.role === "tutor") return renderHomeTutor(currentUser);
  if (currentUser.role === "dosen") return renderHomeDosen(currentUser);
  if (currentUser.role === "admin") return renderHomeAdmin(currentUser);
  return renderHomeTutee(currentUser);
}

/* ==================================================================
   Detail Pertanyaan & Diskusi
   ================================================================== */
function renderDetail() {
  const questionItem = appState.questions.find(item => item.id === appState.activeId);
  if (!questionItem) { appState.view = "home"; return renderHome(); }

  const currentUser = getCurrentUser();
  const adaLanjutan = questionItem.followups.length > 0;
  const lanjutanTerakhir = adaLanjutan ? questionItem.followups[questionItem.followups.length - 1].waktu : 0;
  const milikSaya = Boolean(currentUser.id) && currentUser.id === questionItem.authorId;
  // Dengan pertanyaan lanjutan, thread diurutkan seperti percakapan
  const isiThread = adaLanjutan
    ? [...questionItem.answers, ...questionItem.followups.map(f => ({ ...f, lanjutan: true }))].sort((a, b) => a.waktu - b.waktu)
    : [...questionItem.answers].sort((a, b) => (b.isAccepted ? 1 : 0) - (a.isAccepted ? 1 : 0));
  const tagSpans = questionItem.tags.map(tag => `<span class="meta-tag">#${escapeHtml(tag)}</span>`).join("");

  const answersHtml = isiThread.map(ans => {
    if (ans.lanjutan) {
      return `
        <div class="answer-card" style="border-left:4px solid var(--accent)">
          <div class="answer-head">
            ${renderAvatar(ans.author, questionItem.authorRole)}
            <div class="answer-author">${escapeHtml(ans.author)} <span class="answer-tutor-tag" style="color:var(--accent);background:var(--accentSoft)">Pertanyaan lanjutan</span></div>
            <span class="meta-fill"></span>
            <span class="meta-author">${escapeHtml(ans.createdAt)}</span>
          </div>
          <p class="answer-body">${escapeHtml(ans.body)}</p>
          ${ans.code ? renderCodeBlock(ans.code, ans.codeLang) : ""}
        </div>`;
    }
    // Sistem Penilaian Bintang & Ulasan (Maks 1 kali per soal)
    questionItem.ratings = questionItem.ratings || [];
    const userRatingForQuestion = questionItem.ratings.find(r => r.userId === currentUser.id);
    const ansRatings = questionItem.ratings.filter(r => r.answerId === ans.id);
    const totalAnsRatings = ansRatings.length;
    const avgStars = totalAnsRatings > 0 ? (ansRatings.reduce((sum, r) => sum + r.stars, 0) / totalAnsRatings).toFixed(1) : null;
    const userRatingForThisAns = userRatingForQuestion && userRatingForQuestion.answerId === ans.id ? userRatingForQuestion : null;

    let ratingButtonArea = "";
    if (userRatingForThisAns) {
      ratingButtonArea = `
        <span class="rating-badge-given" title="Alasan yang Anda berikan: ${escapeAttr(userRatingForThisAns.reason)}">
          ${renderIcon("checkCircle", { size: 13, color: "var(--success)" })} Anda memberi ⭐ ${userRatingForThisAns.stars}/5
        </span>
      `;
    } else if (userRatingForQuestion) {
      // User sudah memberi rating untuk jawaban lain di soal ini
      ratingButtonArea = `
        <button class="btn-outline" disabled title="Aturan: Anda hanya dapat memberi rating 1 kali untuk satu pertanyaan ini" style="opacity:0.45;cursor:not-allowed;font-size:11.5px;padding:5px 9px">
          ⭐ Beri Rating (Sudah 1x)
        </button>
      `;
    } else if (currentUser.id && currentUser.id === ans.authorId) {
      ratingButtonArea = `<span style="font-size:11.5px;color:var(--textFaint);font-style:italic">Jawaban Anda</span>`;
    } else if (!appState.isLoggedIn) {
      ratingButtonArea = `
        <button class="btn-outline" data-action="guest-rate-prompt" title="Masuk ke akun untuk memberi rating bintang" style="padding:5px 11px;font-size:12px;border-radius:8px">
          ⭐ Beri Rating Bintang
        </button>
      `;
    } else {
      ratingButtonArea = `
        <button class="btn-outline" data-action="rate-answer" data-qid="${escapeAttr(questionItem.id)}" data-aid="${escapeAttr(ans.id)}" title="Beri Penilaian Bintang (1-5) dan Ulasan Alasan" style="padding:5px 11px;font-size:12px;border-radius:8px">
          ⭐ Beri Rating Bintang
        </button>
      `;
    }

    let dosenActionButtons = "";
    if (currentUser.role === "dosen") {
      if (ans.verificationStatus !== "verified") {
        dosenActionButtons = `
          <button class="btn-primary" data-action="dosen-verify" data-qid="${escapeAttr(questionItem.id)}" data-aid="${escapeAttr(ans.id)}" style="background:var(--success);font-size:12px;padding:6px 12px">
            ${renderIcon("checkCircle", { size: 13 })} Sahkan &amp; Verifikasi
          </button>
          <button class="btn-outline" data-action="dosen-request-revision" data-qid="${escapeAttr(questionItem.id)}" data-aid="${escapeAttr(ans.id)}" style="border-color:var(--warn);color:var(--warn);font-size:12px;padding:6px 12px">
            ${renderIcon("alertTriangle", { size: 13 })} Minta Revisi Tutor
          </button>
        `;
      } else {
        dosenActionButtons = `
          <button class="btn-outline" data-action="dosen-add-postnote" data-qid="${escapeAttr(questionItem.id)}" data-aid="${escapeAttr(ans.id)}" style="font-size:12px;padding:6px 12px">
            ${renderIcon("edit3", { size: 13 })} Edit Catatan Tambahan (Post-Note)
          </button>
        `;
      }
    }

    let tutorRevisionButton = "";
    if (currentUser.id && currentUser.id === ans.authorId && ans.verificationStatus === "needs_revision") {
      tutorRevisionButton = `
        <button class="btn-primary" data-action="tutor-open-revision" data-qid="${escapeAttr(questionItem.id)}" data-aid="${escapeAttr(ans.id)}" style="background:var(--warn);color:#161a23;font-size:12px;padding:6px 12px">
          ${renderIcon("edit3", { size: 13 })} Kirim Jawaban Revisi
        </button>
      `;
    }

    let acceptSolutionArea = "";
    const bolehSahkan = (milikSaya && currentUser.id !== ans.authorId) || currentUser.role === "admin"
      || (currentUser.role === "dosen" && ans.verificationStatus === "verified");
    if (!ans.isAccepted && bolehSahkan && ans.verificationStatus !== "needs_revision" && ans.waktu > lanjutanTerakhir) {
      acceptSolutionArea = `
        <button class="accept-btn" data-action="accept-answer" data-aid="${escapeAttr(ans.id)}">
          ${renderIcon("checkCircle", { size: 14 })} Sahkan &amp; Selesaikan
        </button>
      `;
    }

    // Traktir Pindor selalu opsional; tombolnya menonjol setelah jawaban disahkan
    const bolehTraktir = milikSaya && ans.authorRole === "tutor" && ans.authorId !== currentUser.id
      && !ans.traktiran.some(t => t.dariId === currentUser.id);
    const traktirButton = bolehTraktir ? `
      <button class="${ans.isAccepted ? "btn-yellow" : "btn-outline"}" data-action="open-traktir" data-aid="${escapeAttr(ans.id)}" title="Apresiasi untuk tutor (simulasi, opsional)" style="padding:6px 12px;font-size:12px;border-radius:8px">
        🎁 Traktir Pindor
      </button>
    ` : "";
    const traktiranHtml = ans.traktiran.map(t => `
      <div class="review-item-box" style="margin-top:10px;background:var(--accentYellowSoft);color:var(--accentYellowText)">
        🎁 <strong>${t.dariId === currentUser.id ? "Anda" : escapeHtml(t.dari)}</strong> mentraktir Pindor <strong>${formatRupiah(t.nominal)}</strong> (simulasi)${t.pesan ? `: "${escapeHtml(t.pesan)}"` : ""}
      </div>
    `).join("");

    let revisionHistoryBadge = "";
    if (ans.revisions && ans.revisions.length > 0) {
      const revCount = ans.revisions.length;
      revisionHistoryBadge = `
        <button class="revision-pill-btn" data-action="open-revision-history" data-qid="${escapeAttr(questionItem.id)}" data-aid="${escapeAttr(ans.id)}" title="Buka Riwayat Versi &amp; Komparasi Solusi">
          ${renderIcon("refreshCw", { size: 12 })} Jejak Versi (v1 &rarr; v${revCount + 1})
        </button>
      `;
    }

    return `
      <div class="answer-card ${ans.isAccepted ? "accepted" : ""}">
        <div class="answer-head">
          ${renderAvatar(ans.author, ans.authorRole || (ans.isTutor ? "tutor" : "penanya"))}
          <div>
            <div class="answer-author">
              ${escapeHtml(ans.author)}
              ${ans.isTutor ? `<span class="answer-tutor-tag"> · Peer Tutor</span>` : (ans.authorRole === "dosen" ? `<span class="answer-tutor-tag" style="color:var(--accent2)"> · Verifikator Akademik</span>` : "")}
            </div>
          </div>
          <span class="meta-fill"></span>
          ${revisionHistoryBadge}
          ${ans.isAccepted && ans.verificationStatus === "pending" ? "" : renderVerificationBadge(ans.verificationStatus)}
          ${ans.isAccepted ? `<span class="answer-accepted-tag">${renderIcon("checkCircle", { size: 14 })} Disahkan${ans.acceptedBy ? ` oleh ${escapeHtml(ans.acceptedBy)}` : ""}</span>` : ""}
        </div>

        <!-- Rata-rata Bintang Jawaban -->
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px">
          ${avgStars ? `
            <span class="rating-pill-display">
              ⭐ ${avgStars} / 5.0 (${totalAnsRatings} ulasan)
            </span>
          ` : `
            <span style="font-size:11.5px;color:var(--textFaint);display:inline-flex;align-items:center;gap:4px">
              ${renderIcon("star", { size: 12, color: "var(--textFaint)" })} Belum ada rating bintang
            </span>
          `}
        </div>

        <p class="answer-body">${escapeHtml(ans.body)}</p>
        ${ans.code ? `<div style="margin-bottom:12px">${renderCodeBlock(ans.code, ans.codeLang)}</div>` : ""}

        <!-- Ulasan & Alasan Penilaian Mahasiswa -->
        ${ansRatings.length > 0 ? `
          <div style="margin-top:10px;margin-bottom:12px;padding:10px 14px;background:var(--panelAlt);border:1px solid var(--border);border-radius:10px">
            <div style="font-size:11px;font-weight:700;text-transform:uppercase;color:var(--textFaint);letter-spacing:0.5px;margin-bottom:8px">
              Ulasan &amp; Alasan Penilaian Mahasiswa (${ansRatings.length}):
            </div>
            <div style="display:flex;flex-direction:column;gap:8px">
              ${ansRatings.map(r => `
                <div class="review-item-box">
                  <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:3px">
                    <span style="font-weight:700;color:var(--accentYellowText)">⭐ ${r.stars} / 5 Bintang</span>
                    <span style="font-size:11px;color:var(--textFaint);font-family:var(--font-mono)">${escapeHtml(r.createdAt || "")}</span>
                  </div>
                  <div style="color:var(--text);font-style:italic">"${escapeHtml(r.reason)}"</div>
                  <div style="color:var(--textMuted);font-size:11px;margin-top:3px">— ${escapeHtml(r.userName)}</div>
                </div>
              `).join("")}
            </div>
          </div>
        ` : ""}

        ${ans.postNote ? `
          <div class="post-note-box">
            <div class="post-note-header">${renderIcon("shieldCheck", { size: 13 })} Catatan Tambahan Verifikator (${escapeHtml(ans.verifier || "Dosen")}):</div>
            <div>${escapeHtml(ans.postNote)}</div>
          </div>
        ` : ""}

        ${ans.verificationStatus === "needs_revision" && ans.revisionNote ? `
          <div class="revision-note-box">
            <div class="revision-note-header">${renderIcon("alertTriangle", { size: 13 })} Catatan Koreksi Verifikator (${escapeHtml(ans.verifier || "Dosen")}):</div>
            <div>${escapeHtml(ans.revisionNote)}</div>
          </div>
        ` : ""}

        ${traktiranHtml}

        <div class="answer-footer" style="margin-top:12px;gap:10px;flex-wrap:wrap">
          ${ratingButtonArea}
          ${traktirButton}
          ${dosenActionButtons}
          ${tutorRevisionButton}
          <span style="flex:1"></span>
          ${acceptSolutionArea}
        </div>
      </div>
    `;
  }).join("");

  const answersSection = isiThread.length === 0
    ? `<div class="no-answers">Belum ada tanggapan. Jadilah peer tutor pertama yang membantu!</div>`
    : answersHtml;

  const codeFieldHtml = !appState.showCodeField
    ? `<button class="insert-code-btn" data-action="show-code-field">${renderIcon("code2", { size: 14 })} Sisipkan blok kode</button>`
    : `
      <div style="margin-bottom:10px">
        <div class="code-field-head">
          <select id="answer-lang-select">
            ${SUPPORTED_LANGS.map(lang => `<option value="${lang}" ${appState.answerLang === lang ? "selected" : ""}>${lang}</option>`).join("")}
          </select>
          <button class="code-field-close" data-action="hide-code-field">${renderIcon("x", { size: 15 })}</button>
        </div>
        <textarea id="answer-code-input" class="code-input" rows="4" placeholder="contoh:&#10;def solusi():&#10;    return True">${escapeHtml(appState.answerCode)}</textarea>
        ${appState.answerCode ? renderCodeBlock(appState.answerCode, appState.answerLang) : ""}
      </div>`;

  const canSend = appState.answerBody.trim().length > 0;

  return `
    <div class="detail-wrap">
      <button class="back-btn" data-action="go-home">${renderIcon("arrowLeft", { size: 15 })} Kembali ke dashboard</button>

      <div class="question-panel">
        <div class="panel-tags">${renderStatusBadge(statusTampil(questionItem))}${tagSpans}</div>
        <h1>${escapeHtml(questionItem.title)}</h1>
        <div class="panel-author">
          ${renderAvatar(questionItem.author, questionItem.authorRole || "penanya")}
          <span class="panel-author-text">${escapeHtml(questionItem.author)} · ${escapeHtml(questionItem.createdAt)} · ${questionItem.views} dilihat</span>
        </div>
        <p class="panel-body">${escapeHtml(questionItem.body)}</p>
        ${questionItem.code ? renderCodeBlock(questionItem.code, questionItem.codeLang) : ""}
      </div>

      <h2 class="answers-heading">${questionItem.answers.length} tanggapan di thread ini</h2>
      <div class="answers-list">${answersSection}</div>

      ${!appState.isLoggedIn ? `
        <div class="guest-answer-notice-card">
          <div style="display:flex;align-items:flex-start;gap:14px">
            <div style="background:var(--accentSoft);color:var(--accent);padding:10px;border-radius:12px;display:flex">
              ${renderIcon("lock", { size: 22, color: "var(--accent)" })}
            </div>
            <div style="flex:1">
              <h3 style="margin:0 0 6px;font-size:15px;font-weight:700;color:var(--text)">Ingin Menulis Solusi Koding untuk Pertanyaan Ini?</h3>
              <p style="margin:0 0 14px;font-size:13px;color:var(--textMuted);line-height:1.55">
                Anda sedang menjelajahi forum dalam <strong>Mode Tamu (Hanya Melihat)</strong>. Silakan masuk atau buat akun baru agar Anda dapat mengirimkan solusi koding, diverifikasi oleh dosen verifikator, serta mendapatkan reputasi peer tutor.
              </p>
              <div style="display:flex;gap:10px;flex-wrap:wrap">
                <button class="btn-primary" data-action="go-login" style="padding:8px 16px;font-size:12.5px">
                  ${renderIcon("logIn", { size: 14 })} Masuk ke Akun
                </button>
                <button class="btn-outline" data-action="go-register" style="padding:8px 16px;font-size:12.5px">
                  ${renderIcon("userPlus", { size: 14 })} Daftar Akun Baru
                </button>
              </div>
            </div>
          </div>
        </div>
      ` : (currentUser.role !== "admin" ? `
        <div class="answer-form">
          <div class="answer-form-head">
            ${renderIcon("graduationCap", { size: 16, color: "var(--accent)" })}
            <span>${milikSaya ? "Masih bingung? Tanya lagi di thread ini" : `Tulis tanggapan / solusi sebagai <strong>${escapeHtml(currentUser.name)} (${currentUser.roleLabel})</strong>`}</span>
          </div>
          <textarea id="answer-body-input" rows="3" placeholder="${milikSaya ? "Tulis pertanyaan lanjutan Anda..." : "Jelaskan solusi atau tanggapan Anda..."}" style="margin-bottom:10px">${escapeHtml(appState.answerBody)}</textarea>
          ${codeFieldHtml}
          <button class="send-btn" data-action="submit-answer" ${canSend ? "" : "disabled"}
            style="background:${canSend ? "var(--accent)" : "var(--panelAlt)"};color:${canSend ? "var(--accentText)" : "var(--textFaint)"};cursor:${canSend ? "pointer" : "not-allowed"}">
            ${renderIcon("send", { size: 14 })} ${milikSaya ? "Kirim pertanyaan lanjutan" : "Kirim tanggapan"}
          </button>
        </div>
      ` : "")}
    </div>`;
}

/* ==================================================================
   Form Ajukan Pertanyaan & Deteksi Redundansi Real-Time
   ================================================================== */
function renderAsk() {
  if (!appState.isLoggedIn) {
    return `
      <div class="ask-wrap" style="text-align:center;padding:48px 24px">
        <button class="back-btn" data-action="go-home">${renderIcon("arrowLeft", { size: 15 })} Kembali ke Forum</button>
        <div style="width:60px;height:60px;border-radius:18px;background:var(--accentSoft);color:var(--accent);display:inline-flex;align-items:center;justify-content:center;margin:16px 0 20px">
          ${renderIcon("lock", { size: 28, color: "var(--accent)" })}
        </div>
        <h1 style="font-size:24px;font-weight:800;color:var(--text);margin-bottom:8px">Pendaftaran Akun Diperlukan untuk Bertanya</h1>
        <p style="max-width:540px;margin:0 auto 28px;font-size:14px;color:var(--textMuted);line-height:1.65">
          Anda sedang menjelajahi forum dalam <strong>Mode Tamu (Hanya Melihat)</strong>. Untuk dapat mengajukan pertanyaan kendala koding baru ke forum dan mendapatkan asistensi dari peer tutor serta verifikasi dosen, silakan masuk atau daftar akun terlebih dahulu.
        </p>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
          <button class="btn-primary" data-action="go-login" style="padding:11px 22px;font-size:13.5px">
            ${renderIcon("logIn", { size: 15 })} Masuk ke Akun
          </button>
          <button class="btn-primary" data-action="go-register" style="padding:11px 22px;font-size:13.5px;background:var(--accentYellow);color:#161a23">
            ${renderIcon("userPlus", { size: 15, color: "#161a23" })} Daftar Akun Baru
          </button>
          <button class="btn-outline" data-action="go-home" style="padding:11px 22px;font-size:13.5px">
            ${renderIcon("eye", { size: 15 })} Tetap Lihat-lihat Forum
          </button>
        </div>
      </div>
    `;
  }

  const formData = appState.ask;
  const isFormValid = formData.title.trim().length > 0 && formData.body.trim().length > 0;

  let similarQuestionsHtml = "";
  if (formData.title.trim().length >= 3) {
    const searchTerms = formData.title.toLowerCase().split(/\s+/).filter(w => w.length >= 3);
    const matches = appState.questions.filter(q => {
      const qTitle = q.title.toLowerCase();
      return searchTerms.some(term => qTitle.includes(term));
    }).slice(0, 3);

    if (matches.length > 0) {
      similarQuestionsHtml = `
        <div style="margin-top:10px;padding:12px 14px;border-radius:10px;background:var(--warnSoft);border:1px solid rgba(183,121,31,0.3)">
          <div style="display:flex;align-items:center;gap:6px;font-size:12.5px;font-weight:700;color:var(--warn);margin-bottom:6px">
            ${renderIcon("alertTriangle", { size: 14 })} Rekomendasi Pertanyaan Serupa (Pencegahan Redundansi):
          </div>
          <p style="margin:0 0 8px;font-size:12px;color:var(--textMuted)">Topik ini mungkin sudah pernah ditanyakan sebelumnya. Periksa thread ini terlebih dahulu sebelum bertanya:</p>
          <div style="display:flex;flex-direction:column;gap:6px">
            ${matches.map(m => `
              <button data-action="open-question" data-id="${escapeAttr(m.id)}" style="background:var(--panel);border:1px solid var(--border);border-radius:8px;padding:8px 10px;text-align:left;cursor:pointer;display:flex;align-items:center;gap:8px">
                <span style="font-size:12.5px;font-weight:600;color:var(--text);flex:1">${escapeHtml(m.title)}</span>
                ${renderStatusBadge(statusTampil(m))}
              </button>
            `).join("")}
          </div>
        </div>
      `;
    }
  }

  return `
    <div class="ask-wrap">
      <button class="back-btn" data-action="go-home">${renderIcon("arrowLeft", { size: 15 })} Batal</button>

      <h1>Ajukan pertanyaan baru</h1>
      <p class="intro">Jelaskan kendala koding Anda sedetail mungkin agar rekan peer tutor dan dosen dapat membantu secara akurat.</p>

      <div class="field-group">
        <div class="field">
          <label>Judul pertanyaan (Wajib)</label>
          <input type="text" id="ask-title" placeholder="Contoh: Kenapa loop saya tidak berhenti?" value="${escapeAttr(formData.title)}" />
          ${similarQuestionsHtml}
        </div>

        <div class="field">
          <label>Tag (Opsional/Fleksibel, pisahkan dengan koma):</label>
          <input type="text" id="ask-tags" style="font-family:var(--font-mono)" placeholder="python, rekursi, algoritma" value="${escapeAttr(formData.tags)}" />
        </div>

        <div class="field">
          <label>Deskripsi kendala teknis (Wajib)</label>
          <textarea id="ask-body" rows="4" placeholder="Ceritakan apa yang sudah dicoba dan pesan error yang muncul...">${escapeHtml(formData.body)}</textarea>
        </div>

        <div class="field">
          <label>Cuplikan kode koding (opsional)</label>
          <div style="display:flex;justify-content:space-between;margin-bottom:8px">
            <select id="ask-lang">
              ${SUPPORTED_LANGS.map(lang => `<option value="${lang}" ${formData.lang === lang ? "selected" : ""}>${lang}</option>`).join("")}
            </select>
          </div>
          <textarea id="ask-code" rows="5" class="code-input" placeholder="tempel kode di sini...">${escapeHtml(formData.code)}</textarea>
          ${formData.code ? renderCodeBlock(formData.code, formData.lang) : ""}
        </div>

        <div class="ask-actions">
          <button class="btn-submit" data-action="submit-question"
            style="background:${isFormValid ? "var(--accent)" : "var(--panelAlt)"};color:${isFormValid ? "var(--accentText)" : "var(--textFaint)"};cursor:pointer">
            ${renderIcon("send", { size: 15 })} Kirim Pertanyaan (Status: Open)
          </button>
          <button class="btn-outline" data-action="go-home">Batal</button>
        </div>
      </div>
    </div>`;
}

/* ==================================================================
   Core Render Function (Routing Halaman Mandiri, Bebas Pop-up)
   ================================================================== */
function renderNotification() {
  if (!appState.notification) return "";
  return `
    <div style="background:var(--accentSoft);border:1px solid var(--accent);border-radius:12px;padding:12px 16px;margin-bottom:18px;display:flex;align-items:center;justify-content:space-between;gap:12px;color:var(--text);animation:popIn 0.2s ease-out">
      <div style="display:flex;align-items:center;gap:10px;font-size:13.5px">
        ${renderIcon("checkCircle", { size: 18, color: "var(--accent)" })}
        <div>${appState.notification}</div>
      </div>
      <button data-action="dismiss-notification" style="background:none;border:none;color:var(--textMuted);cursor:pointer;padding:2px;display:flex;align-items:center" title="Tutup pemberitahuan">
        ${renderIcon("x", { size: 16 })}
      </button>
    </div>
  `;
}

/* ==================================================================
   CUSTOM IN-APP MODAL / POPUP SYSTEM (MENGGANTIKAN POP-UP CHROME)
   ================================================================== */
function openModal(modalObj) {
  appState.activeModal = modalObj;
  render();
}

function closeModal() {
  appState.activeModal = null;
  render();
}

function openAlertModal(title, message, iconType = "info") {
  openModal({
    type: "alert",
    title: title,
    message: message,
    icon: iconType
  });
}

function openConfirmModal(title, message, onConfirmAction, confirmText = "Ya, Lanjutkan", confirmClass = "btn-primary", icon = "alertTriangle") {
  openModal({
    type: "confirm",
    title: title,
    message: message,
    confirmAction: onConfirmAction,
    confirmText: confirmText,
    confirmClass: confirmClass,
    icon: icon
  });
}

function renderModal() {
  const m = appState.activeModal;
  if (!m) return "";

  if (m.type === "alert") {
    let iconColor = "var(--accent)";
    if (m.icon === "alertTriangle") iconColor = "var(--warn)";
    else if (m.icon === "slash" || m.icon === "xCircle") iconColor = "var(--danger)";
    else if (m.icon === "checkCircle") iconColor = "var(--success)";

    return `
      <div class="modal-overlay" data-action="close-modal-backdrop">
        <div class="modal-card" style="max-width:440px">
          <div class="modal-header">
            <h3 class="modal-title">
              ${renderIcon(m.icon || "info", { size: 17, color: iconColor })}
              <span>${escapeHtml(m.title || "Pemberitahuan Sistem")}</span>
            </h3>
            <button class="modal-close-btn" data-action="close-modal" title="Tutup">
              ${renderIcon("x", { size: 16 })}
            </button>
          </div>
          <div class="modal-body">
            <div style="font-size:13.5px;line-height:1.6;color:var(--text)">${m.message}</div>
          </div>
          <div class="modal-footer">
            <button class="btn-primary" data-action="close-modal" style="padding:8px 18px">Tutup / Mengerti</button>
          </div>
        </div>
      </div>
    `;
  }

  if (m.type === "confirm") {
    return `
      <div class="modal-overlay" data-action="close-modal-backdrop">
        <div class="modal-card" style="max-width:460px">
          <div class="modal-header">
            <h3 class="modal-title">
              ${renderIcon(m.icon || "alertTriangle", { size: 17, color: m.confirmClass === "btn-danger" ? "var(--danger)" : "var(--accentYellow)" })}
              <span>${escapeHtml(m.title || "Konfirmasi Tindakan")}</span>
            </h3>
            <button class="modal-close-btn" data-action="close-modal" title="Tutup">
              ${renderIcon("x", { size: 16 })}
            </button>
          </div>
          <div class="modal-body">
            <div style="font-size:13.5px;line-height:1.6;color:var(--text)">${m.message}</div>
          </div>
          <div class="modal-footer">
            <button class="btn-outline" data-action="close-modal">Batal</button>
            <button class="${m.confirmClass || "btn-primary"}" data-action="${escapeAttr(m.confirmAction)}">${escapeHtml(m.confirmText || "Ya, Lanjutkan")}</button>
          </div>
        </div>
      </div>
    `;
  }

  if (m.type === "request-bimbingan") {
    return `
      <div class="modal-overlay" data-action="close-modal-backdrop">
        <div class="modal-card" style="max-width:540px">
          <div class="modal-header">
            <h3 class="modal-title">
              ${renderIcon("calendar", { size: 17, color: "var(--accent)" })}
              <span>Formulir Permohonan Bimbingan Belajar Coding</span>
            </h3>
            <button class="modal-close-btn" data-action="close-modal" title="Tutup">
              ${renderIcon("x", { size: 16 })}
            </button>
          </div>
          <div class="modal-body">
            <div>
              <label class="modal-label">Topik / Kendala Koding yang Ingin Dipelajari <span style="color:var(--danger)">*</span></label>
              <input type="text" id="modal-bim-topik" class="modal-input" placeholder="Contoh: Pemahaman Dasar Rekursi, Debugging React Hooks, Query SQL JOIN" autofocus />
            </div>

            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
              <div>
                <label class="modal-label">Bahasa Pemrograman <span style="color:var(--danger)">*</span></label>
                <select id="modal-bim-bahasa" class="modal-select">
                  <option value="python">Python</option>
                  <option value="javascript">JavaScript / React</option>
                  <option value="java">Java</option>
                  <option value="sql">SQL / Database</option>
                </select>
              </div>
              <div>
                <label class="modal-label">Pilih Peer Tutor Siaga <span style="color:var(--danger)">*</span></label>
                <select id="modal-bim-tutor" class="modal-select">
                  ${getTutorAktif().map(t => `<option value="${escapeAttr(t.id)}">${escapeHtml(t.name)}${t.bio ? ` (${escapeHtml(t.bio.slice(0, 50))})` : ""}</option>`).join("") || `<option value="">Belum ada tutor aktif</option>`}
                </select>
              </div>
            </div>

            <div>
              <label class="modal-label">Usulan Waktu Luang Anda (Penanya)</label>
              <input type="text" id="modal-bim-waktu" class="modal-input" placeholder="Contoh: Jumat sore setelah jam 14.00, atau Sabtu pagi jam 09.00" />
              <div style="font-size:11.5px;color:var(--textMuted);margin-top:4px">
                *Catatan: Jadwal resmi &amp; link Google Meet akan ditetapkan &amp; dikonfirmasi oleh tutor pilihan Anda.
              </div>
            </div>

            <div>
              <label class="modal-label">Catatan Tambahan / Pesan untuk Tutor (Opsional)</label>
              <textarea id="modal-bim-catatan" class="modal-textarea" rows="3" placeholder="Deskripsikan bagian kode yang error atau materi praktikum yang belum dipahami..."></textarea>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn-outline" data-action="close-modal">Batal</button>
            <button class="btn-primary" data-action="submit-request-bimbingan">
              ${renderIcon("calendar", { size: 14 })} Kirim Permohonan Bimbingan Belajar Coding
            </button>
          </div>
        </div>
      </div>
    `;
  }

  if (m.type === "tutor-set-jadwal") {
    return `
      <div class="modal-overlay" data-action="close-modal-backdrop">
        <div class="modal-card" style="max-width:540px">
          <div class="modal-header">
            <h3 class="modal-title">
              ${renderIcon("calendar", { size: 17, color: "var(--accentYellow)" })}
              <span>Tetapkan Jadwal Resmi Bimbingan Belajar Coding</span>
            </h3>
            <button class="modal-close-btn" data-action="close-modal" title="Tutup">
              ${renderIcon("x", { size: 16 })}
            </button>
          </div>
          <div class="modal-body">
            <div style="background:var(--panelAlt);padding:12px 14px;border-radius:10px;border:1px solid var(--border);font-size:12.5px;line-height:1.6">
              <div><strong>Topik Bimbingan:</strong> ${escapeHtml(m.topik)}</div>
              <div><strong>Mahasiswa Penanya:</strong> ${escapeHtml(m.tutee)}</div>
              <div><strong>Usulan Waktu Penanya:</strong> <span style="color:var(--accentYellowText);font-weight:600">"${escapeHtml(m.preferensiWaktu || "Fleksibel")}"</span></div>
            </div>

            <div>
              <label class="modal-label">Tanggal &amp; Jam Bimbingan Resmi <span style="color:var(--danger)">*</span></label>
              <input type="text" id="modal-jadwal-waktu" class="modal-input" value="${escapeAttr(m.defaultJadwal)}" placeholder="Contoh: Jumat, 20 Nov 2026 · 14.00 - 15.30 WIB" autofocus />
            </div>

            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
              <div>
                <label class="modal-label">Tempat / Ruang Pertemuan</label>
                <input type="text" id="modal-jadwal-tempat" class="modal-input" value="${escapeAttr(m.defaultTempat)}" placeholder="Contoh: Google Meet TI-UIN / Lab Komputer 3" />
              </div>
              <div>
                <label class="modal-label">Tautan Google Meet Sesi Bimbingan</label>
                <input type="text" id="modal-jadwal-meet" class="modal-input" value="${escapeAttr(m.defaultMeet)}" placeholder="https://meet.google.com/uin-..." />
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn-outline" data-action="close-modal">Batal</button>
            <button class="btn-primary" data-action="submit-tutor-jadwal" style="background:var(--accentYellow);color:#161a23;font-weight:700">
              ${renderIcon("checkCircle", { size: 14, color: "#161a23" })} Konfirmasi &amp; Tetapkan Jadwal
            </button>
          </div>
        </div>
      </div>
    `;
  }

  if (m.type === "admin-change-role") {
    return `
      <div class="modal-overlay" data-action="close-modal-backdrop">
        <div class="modal-card" style="max-width:500px">
          <div class="modal-header">
            <h3 class="modal-title">
              ${renderIcon("shieldCheck", { size: 17, color: "var(--accent)" })}
              <span>Ubah Peran / Hak Akses Pengguna</span>
            </h3>
            <button class="modal-close-btn" data-action="close-modal" title="Tutup">
              ${renderIcon("x", { size: 16 })}
            </button>
          </div>
          <div class="modal-body">
            <div style="background:var(--panelAlt);padding:10px 14px;border-radius:10px;border:1px solid var(--border);font-size:12.5px;line-height:1.6">
              <div><strong>Nama Pengguna:</strong> ${escapeHtml(m.user.name)}</div>
              <div><strong>NIM / NIP:</strong> ${escapeHtml(m.user.nimNip || "-")}</div>
              <div><strong>Peran Saat Ini:</strong> <span style="color:var(--accent);font-weight:700">${escapeHtml(m.user.roleLabel)}</span></div>
            </div>

            <div>
              <label class="modal-label">Pilih Peran Baru <span style="color:var(--danger)">*</span></label>
              <select id="modal-role-select" class="modal-select">
                <option value="penanya" ${m.user.role === "penanya" ? "selected" : ""}>Mahasiswa Penanya (Tutee)</option>
                <option value="tutor" ${m.user.role === "tutor" ? "selected" : ""}>Mahasiswa Tutor (Peer Tutor Koding)</option>
                <option value="dosen" ${m.user.role === "dosen" ? "selected" : ""}>Dosen Verifikasi</option>
                <option value="admin" ${m.user.role === "admin" ? "selected" : ""}>Admin Program Studi TI</option>
              </select>
            </div>

            <div>
              <label class="modal-label">Alasan Perubahan Peran <span style="color:var(--danger)">*</span> (Wajib Audit Trail)</label>
              <textarea id="modal-role-reason" class="modal-textarea" rows="3" placeholder="Contoh: SK Peer Tutor Semester Ganjil 2026/2027, Penugasan Dosen Pembina, dsb." autofocus></textarea>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn-outline" data-action="close-modal">Batal</button>
            <button class="btn-primary" data-action="submit-admin-change-role">
              ${renderIcon("shieldCheck", { size: 14 })} Terapkan Perubahan Peran
            </button>
          </div>
        </div>
      </div>
    `;
  }

  if (m.type === "admin-revoke-tutor") {
    return `
      <div class="modal-overlay" data-action="close-modal-backdrop">
        <div class="modal-card" style="max-width:500px">
          <div class="modal-header">
            <h3 class="modal-title">
              ${renderIcon("slash", { size: 17, color: "var(--warn)" })}
              <span>Cabut Status Mahasiswa Tutor</span>
            </h3>
            <button class="modal-close-btn" data-action="close-modal" title="Tutup">
              ${renderIcon("x", { size: 16 })}
            </button>
          </div>
          <div class="modal-body">
            <div style="background:var(--warnSoft);color:var(--warn);padding:12px 14px;border-radius:10px;border:1px solid rgba(245,158,11,0.3);font-size:12.5px;line-height:1.5">
              <strong>Peringatan Otoritas Admin:</strong> Anda akan mencabut status Peer Tutor untuk <strong>${escapeHtml(m.user.name)}</strong>. Akun ini akan dikembalikan menjadi Mahasiswa Penanya.
            </div>

            <div>
              <label class="modal-label">Alasan Pencabutan Status Tutor <span style="color:var(--danger)">*</span> (Wajib Akuntabilitas)</label>
              <textarea id="modal-revoke-reason" class="modal-textarea" rows="3" placeholder="Contoh: Evaluasi performa semester ganjil, pengunduran diri tutor, atau ketidaksesuaian pedoman asistensi..." autofocus></textarea>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn-outline" data-action="close-modal">Batal</button>
            <button class="btn-danger" data-action="submit-admin-revoke-tutor">
              ${renderIcon("slash", { size: 14 })} Cabut Status Tutor
            </button>
          </div>
        </div>
      </div>
    `;
  }

  if (m.type === "admin-delete-user") {
    return `
      <div class="modal-overlay" data-action="close-modal-backdrop">
        <div class="modal-card" style="max-width:500px">
          <div class="modal-header">
            <h3 class="modal-title">
              ${renderIcon("trash2", { size: 17, color: "var(--danger)" })}
              <span>Konfirmasi Penghapusan Akun</span>
            </h3>
            <button class="modal-close-btn" data-action="close-modal" title="Tutup">
              ${renderIcon("x", { size: 16 })}
            </button>
          </div>
          <div class="modal-body">
            <div style="background:rgba(239,68,68,0.15);color:#FCA5A5;padding:12px 14px;border-radius:10px;border:1px solid rgba(239,68,68,0.3);font-size:12.5px;line-height:1.5">
              <strong>Tindakan Permanen:</strong> Anda akan menghapus akun <strong>${escapeHtml(m.user.name)}</strong> (${escapeHtml(m.user.roleLabel)}). Akun ini tidak akan dapat login lagi.
            </div>

            <div>
              <label class="modal-label">Alasan Penghapusan Akun <span style="color:var(--danger)">*</span> (Wajib Audit Trail)</label>
              <textarea id="modal-delete-user-reason" class="modal-textarea" rows="3" placeholder="Contoh: Akun mahasiswa telah lulus, duplikasi entitas, atau pelanggaran ketentuan..." autofocus></textarea>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn-outline" data-action="close-modal">Batal</button>
            <button class="btn-danger" data-action="submit-admin-delete-user">
              ${renderIcon("trash2", { size: 14 })} Hapus Akun Permanen
            </button>
          </div>
        </div>
      </div>
    `;
  }

  if (m.type === "rate-answer") {
    const starNum = m.selectedStars || 5;
    const starLabels = {
      1: "⭐ (1/5) Sangat Kurang Membantu",
      2: "⭐⭐ (2/5) Kurang Membantu",
      3: "⭐⭐⭐ (3/5) Cukup Membantu",
      4: "⭐⭐⭐⭐ (4/5) Bagus &amp; Solutif",
      5: "⭐⭐⭐⭐⭐ (5/5) Sangat Memuaskan &amp; Jelas"
    };

    return `
      <div class="modal-overlay" data-action="close-modal-backdrop">
        <div class="modal-card" style="max-width:500px">
          <div class="modal-header">
            <h3 class="modal-title">
              ${renderIcon("star", { size: 17, color: "var(--accentYellow)" })}
              <span>Beri Rating Solusi Peer Tutor</span>
            </h3>
            <button class="modal-close-btn" data-action="close-modal" title="Tutup">
              ${renderIcon("x", { size: 16 })}
            </button>
          </div>
          <div class="modal-body">
            <div style="background:var(--panelAlt);padding:10px 14px;border-radius:10px;border:1px solid var(--border);font-size:12.5px;line-height:1.6">
              <div><strong>Pertanyaan:</strong> ${escapeHtml(m.questionTitle)}</div>
              <div><strong>Peer Tutor:</strong> ${escapeHtml(m.tutorName)}</div>
            </div>

            <div>
              <label class="modal-label">Pilih Jumlah Bintang (1 - 5) <span style="color:var(--danger)">*</span></label>
              <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-bottom:6px">
                ${[1, 2, 3, 4, 5].map(n => `
                  <button type="button" class="star-select-btn ${starNum === n ? "active" : ""}" data-action="select-modal-star" data-star="${n}">
                    ⭐ ${n}
                  </button>
                `).join("")}
              </div>
              <div style="font-size:12px;color:var(--accentYellowHover);font-weight:600">
                ${starLabels[starNum]}
              </div>
            </div>

            <div>
              <label class="modal-label">Alasan Penilaian / Masukan untuk Tutor <span style="color:var(--danger)">*</span></label>
              <textarea id="modal-rating-reason" class="modal-textarea" rows="3" placeholder="Tuliskan ulasan mengapa solusi tutor ini membantu kendala koding Anda..." autofocus></textarea>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn-outline" data-action="close-modal">Batal</button>
            <button class="btn-primary" data-action="submit-rate-answer" style="background:var(--accentYellow);color:#161a23;font-weight:700">
              ${renderIcon("star", { size: 14, color: "#161a23" })} Kirim Penilaian Bintang
            </button>
          </div>
        </div>
      </div>
    `;
  }

  if (m.type === "traktir") {
    return `
      <div class="modal-overlay" data-action="close-modal-backdrop">
        <div class="modal-card" style="max-width:460px">
          <div class="modal-header">
            <h3 class="modal-title"><span>🎁 Traktir Pindor untuk ${escapeHtml(m.tutorName)}</span></h3>
            <button class="modal-close-btn" data-action="close-modal" title="Tutup">
              ${renderIcon("x", { size: 16 })}
            </button>
          </div>
          <div class="modal-body">
            <div style="background:var(--accentSoft);padding:10px 14px;border-radius:10px;font-size:12.5px;line-height:1.55">
              <strong>Ini hanya simulasi.</strong> Tidak ada uang asli yang dibayar atau dipindahkan. Traktiran bersifat sukarela.
              ${m.isAccepted ? "" : "<br/>Jawaban ini belum disahkan, tetapi Anda tetap boleh mentraktir."}
            </div>
            <div>
              <label class="modal-label" for="modal-traktir-nominal">Nominal (Rp) <span style="color:var(--danger)">*</span></label>
              <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px">
                ${NOMINAL_TRAKTIR.map(n => `<button type="button" class="star-select-btn" data-action="pilih-nominal" data-nominal="${n}">${formatRupiah(n)}</button>`).join("")}
              </div>
              <input type="text" inputmode="numeric" id="modal-traktir-nominal" class="modal-input" placeholder="Atau ketik sendiri, contoh: 15000" />
            </div>
            <div>
              <label class="modal-label" for="modal-traktir-pesan">Pesan untuk Tutor (Opsional)</label>
              <input type="text" id="modal-traktir-pesan" class="modal-input" maxlength="200" placeholder="Contoh: Makasih, sangat membantu!" />
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn-outline" data-action="close-modal">Tidak Jadi</button>
            <button class="btn-yellow" data-action="submit-traktir">Kirim Traktiran</button>
          </div>
        </div>
      </div>
    `;
  }

  if (m.type === "verify-reject") {
    return `
      <div class="modal-overlay" data-action="close-modal-backdrop">
        <div class="modal-card" style="max-width:520px">
          <div class="modal-header">
            <h3 class="modal-title">
              ${renderIcon("edit3", { size: 17, color: "var(--warn)" })}
              <span>Minta Revisi Jawaban Tutor</span>
            </h3>
            <button class="modal-close-btn" data-action="close-modal" title="Tutup">
              ${renderIcon("x", { size: 16 })}
            </button>
          </div>
          <div class="modal-body">
            <p style="margin:0;font-size:12.5px;color:var(--textMuted)">
              Jawaban peer tutor akan dikembalikan ke status <strong>Needs Revision</strong>. Peer tutor akan menerima notifikasi koreksi ini untuk diperbaiki.
            </p>

            <div>
              <label class="modal-label">Catatan Kesalahan &amp; Panduan Perbaikan <span style="color:var(--danger)">*</span></label>
              <textarea id="modal-revision-note" class="modal-textarea" rows="4" placeholder="Tuliskan bagian kode yang keliru dan petunjuk cara memperbaikinya..." autofocus>${escapeHtml(m.existingNote || "")}</textarea>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn-outline" data-action="close-modal">Batal</button>
            <button class="btn-primary" data-action="submit-verify-reject" style="background:var(--warn);color:#161a23;font-weight:700">
              ${renderIcon("edit3", { size: 14, color: "#161a23" })} Kirim Permintaan Revisi
            </button>
          </div>
        </div>
      </div>
    `;
  }

  if (m.type === "verify-postnote") {
    return `
      <div class="modal-overlay" data-action="close-modal-backdrop">
        <div class="modal-card" style="max-width:520px">
          <div class="modal-header">
            <h3 class="modal-title">
              ${renderIcon("fileText", { size: 17, color: "var(--accent)" })}
              <span>${m.isEditing ? "Perbarui Catatan Dosen (Post-Note)" : "Sahkan Solusi + Catatan Tambahan (Post-Note)"}</span>
            </h3>
            <button class="modal-close-btn" data-action="close-modal" title="Tutup">
              ${renderIcon("x", { size: 16 })}
            </button>
          </div>
          <div class="modal-body">
            <p style="margin:0;font-size:12.5px;color:var(--textMuted)">
              Catatan tambahan ini memperkaya solusi koding tanpa membatalkan status terverifikasi resmi.
            </p>

            <div>
              <label class="modal-label">Isi Catatan Tambahan Dosen (Post-Note)</label>
              <textarea id="modal-postnote-text" class="modal-textarea" rows="4" placeholder="Contoh: Solusi sudah tepat. Sebagai wawasan tambahan, perhatikan efisiensi memori loop..." autofocus>${escapeHtml(m.existingNote || "")}</textarea>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn-outline" data-action="close-modal">Batal</button>
            <button class="btn-primary" data-action="submit-verify-postnote">
              ${renderIcon("checkCircle", { size: 14 })} Simpan &amp; Sahkan
            </button>
          </div>
        </div>
      </div>
    `;
  }

  if (m.type === "tutor-submit-revision") {
    return `
      <div class="modal-overlay" data-action="close-modal-backdrop">
        <div class="modal-card" style="max-width:540px">
          <div class="modal-header">
            <h3 class="modal-title">
              ${renderIcon("checkCircle", { size: 17, color: "var(--accentYellow)" })}
              <span>Kirim Perbaikan Jawaban Koding</span>
            </h3>
            <button class="modal-close-btn" data-action="close-modal" title="Tutup">
              ${renderIcon("x", { size: 16 })}
            </button>
          </div>
          <div class="modal-body">
            <div style="background:var(--warnSoft);color:var(--warn);padding:10px 14px;border-radius:10px;border-left:3px solid var(--warn);font-size:12.5px;line-height:1.5">
              <strong>Catatan Perbaikan dari Dosen Verifikator:</strong><br/>
              ${escapeHtml(m.revisionNote)}
            </div>

            <div>
              <label class="modal-label">Penjelasan Solusi yang Telah Diperbaiki <span style="color:var(--danger)">*</span></label>
              <textarea id="modal-revised-body" class="modal-textarea" rows="4" autofocus>${escapeHtml(m.currentBody || "")}</textarea>
            </div>

            <div>
              <label class="modal-label">Kode Program Perbaikan (Opsional)</label>
              <textarea id="modal-revised-code" class="modal-textarea" rows="5" style="font-family:var(--font-mono);font-size:12px" placeholder="Masukkan snippet kode yang telah diperbaiki...">${escapeHtml(m.currentCode || "")}</textarea>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn-outline" data-action="close-modal">Batal</button>
            <button class="btn-primary" data-action="submit-tutor-revision">
              ${renderIcon("checkCircle", { size: 14 })} Kirim Jawaban Revisi
            </button>
          </div>
        </div>
      </div>
    `;
  }

  if (m.type === "admin-delete-question") {
    return `
      <div class="modal-overlay" data-action="close-modal-backdrop">
        <div class="modal-card" style="max-width:500px">
          <div class="modal-header">
            <h3 class="modal-title">
              ${renderIcon("trash2", { size: 17, color: "var(--danger)" })}
              <span>Moderasi Hapus Pertanyaan Forum</span>
            </h3>
            <button class="modal-close-btn" data-action="close-modal" title="Tutup">
              ${renderIcon("x", { size: 16 })}
            </button>
          </div>
          <div class="modal-body">
            <div style="background:var(--panelAlt);padding:10px 14px;border-radius:10px;border:1px solid var(--border);font-size:12.5px;line-height:1.6">
              <div><strong>Judul Pertanyaan:</strong> ${escapeHtml(m.questionTitle)}</div>
              <div><strong>Penanya:</strong> ${escapeHtml(m.author)}</div>
            </div>

            <div>
              <label class="modal-label">Alasan Moderasi / Penghapusan <span style="color:var(--danger)">*</span></label>
              <textarea id="modal-delete-question-reason" class="modal-textarea" rows="3" placeholder="Contoh: Mengandung spam, di luar materi koding perkuliahan, atau pelanggaran etika..." autofocus></textarea>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn-outline" data-action="close-modal">Batal</button>
            <button class="btn-danger" data-action="submit-admin-delete-question">
              ${renderIcon("trash2", { size: 14 })} Hapus Pertanyaan
            </button>
          </div>
        </div>
      </div>
    `;
  }

  if (m.type === "revision-history") {
    const q = appState.questions.find(item => item.id === m.qid);
    const ans = q ? q.answers.find(a => a.id === m.aid) : null;
    if (!ans) return "";

    const revList = ans.revisions || [];
    const totalVersions = revList.length + 1;
    const latestVersion = totalVersions;
    const prevRev = revList[0] || { body: ans.body, code: ans.code, createdAt: "Versi Awal" };
    const revNote = ans.revisionNote || prevRev.revisionNote || "Mohon tinjau kembali kesesuaian logika kode dengan arahan materi perkuliahan.";
    const verifierName = ans.verifier || prevRev.verifier || "Dosen Pengampu";

    return `
      <div class="modal-overlay" data-action="close-modal-backdrop">
        <div class="modal-card" style="max-width:860px;width:95%">
          <div class="modal-header">
            <h3 class="modal-title">
              ${renderIcon("refreshCw", { size: 17, color: "var(--accent)" })}
              <span>Riwayat Versi Solusi Koding</span>
            </h3>
            <button class="modal-close-btn" data-action="close-modal" title="Tutup">
              ${renderIcon("x", { size: 16 })}
            </button>
          </div>
          <div class="modal-body" style="max-height:80vh;overflow-y:auto">
            <!-- Header Ringkasan Jawaban & Tutor -->
            <div style="background:var(--panelAlt);padding:12px 16px;border-radius:12px;border:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">
              <div>
                <div style="font-size:11px;font-weight:700;text-transform:uppercase;color:var(--textFaint);letter-spacing:0.5px">Diskusi Koding:</div>
                <div style="font-weight:700;font-size:14px;color:var(--text)">${escapeHtml(q.title)}</div>
                <div style="font-size:12px;color:var(--textMuted);margin-top:2px">
                  Peer Tutor: <strong>${escapeHtml(ans.author)}</strong> · Total Rekam Jejak: <strong>${totalVersions} Versi Solusi</strong>
                </div>
              </div>
              <div>
                ${renderVerificationBadge(ans.verificationStatus)}
              </div>
            </div>

            <!-- Catatan Evaluasi Dosen yang Memerintahkan Revisi -->
            <div style="background:var(--warnSoft);color:var(--warn);padding:12px 16px;border-radius:12px;border:1px solid rgba(245,158,11,0.3);font-size:12.5px;line-height:1.5">
              <div style="font-weight:700;display:flex;align-items:center;gap:6px;margin-bottom:4px">
                ${renderIcon("alertTriangle", { size: 15, color: "var(--warn)" })}
                <span>Catatan Koreksi &amp; Panduan Revisi dari Verifikator (${escapeHtml(verifierName)}):</span>
              </div>
              <div style="font-style:italic">"${escapeHtml(revNote)}"</div>
            </div>

            <!-- Header Komparasi Berdampingan -->
            <div style="display:flex;align-items:center;justify-content:space-between;margin-top:6px">
              <span style="font-size:13px;font-weight:700;color:var(--text)">
                Komparasi Perubahan Kode &amp; Penjelasan:
              </span>
              <span style="font-size:11.5px;color:var(--textFaint);font-family:var(--font-mono)">
                Audit Trail Entitas: REVISI_JAWABAN (v1 &rarr; v${latestVersion})
              </span>
            </div>

            <div class="revision-diff-grid">
              <!-- Kolom Kiri: Versi 1 (Sebelum Revisi) -->
              <div class="revision-version-card initial">
                <div class="revision-version-header">
                  <div class="revision-version-title" style="color:var(--warn)">
                    ${renderIcon("fileText", { size: 14 })}
                    <span>Versi 1 (Sebelum Revisi)</span>
                  </div>
                  <span class="diff-indicator-badge old">v1 · ${escapeHtml(prevRev.createdAt || "Awal")}</span>
                </div>
                <div style="font-size:12.5px;line-height:1.55;color:var(--text)">
                  ${escapeHtml(prevRev.body)}
                </div>
                ${prevRev.code ? `
                  <div style="margin-top:6px">
                    <div style="font-size:11px;font-weight:700;color:var(--textFaint);margin-bottom:4px">KODE SEBELUM REVISI:</div>
                    ${renderCodeBlock(prevRev.code, prevRev.codeLang || ans.codeLang)}
                  </div>
                ` : ""}
              </div>

              <!-- Kolom Kanan: Versi Terkini (Setelah Perbaikan) -->
              <div class="revision-version-card revised">
                <div class="revision-version-header">
                  <div class="revision-version-title" style="color:var(--success)">
                    ${renderIcon("checkCircle", { size: 14 })}
                    <span>Versi ${latestVersion} (Hasil Perbaikan)</span>
                  </div>
                  <span class="diff-indicator-badge new">v${latestVersion} · Terkini</span>
                </div>
                <div style="font-size:12.5px;line-height:1.55;color:var(--text)">
                  ${escapeHtml(ans.body)}
                </div>
                ${ans.code ? `
                  <div style="margin-top:6px">
                    <div style="font-size:11px;font-weight:700;color:var(--textFaint);margin-bottom:4px">KODE HASIL PERBAIKAN:</div>
                    ${renderCodeBlock(ans.code, ans.codeLang)}
                  </div>
                ` : ""}
              </div>
            </div>

            ${ans.postNote ? `
              <!-- Catatan Tambahan (Post-Note) Dosen Pasca Pengesahan -->
              <div style="background:var(--panelAlt);padding:12px 16px;border-radius:12px;border:1px solid var(--accent);margin-top:8px">
                <div style="font-weight:700;font-size:12.5px;color:var(--accent);display:flex;align-items:center;gap:6px;margin-bottom:4px">
                  ${renderIcon("checkCircle", { size: 14, color: "var(--accent)" })}
                  <span>Catatan Pengesahan Dosen (Post-Note Pasca-Verifikasi):</span>
                </div>
                <div style="font-size:12.5px;color:var(--text);line-height:1.5">
                  "${escapeHtml(ans.postNote)}"
                </div>
              </div>
            ` : ""}
          </div>
          <div class="modal-footer">
            <button class="btn-primary" data-action="close-modal" style="padding:8px 20px">
              Tutup Pratinjau Jejak Revisi
            </button>
          </div>
        </div>
      </div>
    `;
  }

  if (m.type === "auth-required") {
    const actionText = m.actionText || "mengakses fitur ini";
    return `
      <div class="modal-overlay" data-action="close-modal-backdrop">
        <div class="modal-card auth-modal-card" style="max-width:480px">
          <div class="modal-header">
            <h3 class="modal-title" style="display:flex;align-items:center;gap:8px;color:var(--accent)">
              ${renderIcon("lock", { size: 18, color: "var(--accent)" })}
              <span>Akses Memerlukan Akun Terdaftar</span>
            </h3>
            <button class="modal-close-btn" data-action="close-modal" title="Tutup">
              ${renderIcon("x", { size: 16 })}
            </button>
          </div>
          <div class="modal-body" style="text-align:center;padding:24px 20px">
            <div style="width:58px;height:58px;border-radius:18px;background:var(--accentSoft);color:var(--accent);display:inline-flex;align-items:center;justify-content:center;margin-bottom:14px">
              ${renderIcon("userPlus", { size: 28, color: "var(--accent)" })}
            </div>
            <h4 style="margin:0 0 8px;font-size:17px;font-weight:700">Yuk, Masuk atau Buat Akun Dulu!</h4>
            <p style="margin:0 0 16px;font-size:13.5px;color:var(--textMuted);line-height:1.55">
              Sebagai pengunjung (<strong>Mode Tamu</strong>), Anda bebas membaca pertanyaan, melihat solusi kode terverifikasi dosen, dan mengecek jadwal bimbingan belajar coding.<br/><br/>
              Untuk <strong>${escapeHtml(actionText)}</strong>, Anda perlu memiliki akun mahasiswa, peer tutor, atau dosen di sistem <strong>Tanya Baris</strong>.
            </p>
            <div style="background:var(--panelAlt);border:1px solid var(--border);border-radius:12px;padding:12px;font-size:12.5px;text-align:left;margin-bottom:8px">
              <div style="font-weight:700;color:var(--accent);margin-bottom:4px;display:flex;align-items:center;gap:6px">
                ${renderIcon("info", { size: 13, color: "var(--accent)" })} Informasi Akun:
              </div>
              <div style="color:var(--textMuted);line-height:1.45">
                Silakan <strong>Daftar Akun Baru</strong> sebagai Mahasiswa Penanya untuk langsung aktif, atau <strong>Masuk</strong> jika Anda sudah memiliki akun terdaftar.
              </div>
            </div>
          </div>
          <div class="modal-footer" style="display:flex;gap:10px;justify-content:flex-end">
            <button class="btn-outline" data-action="close-modal" style="padding:8px 14px">Tetap Lihat-lihat Saja</button>
            <button class="btn-outline" data-action="open-register-from-modal" style="padding:8px 14px">Daftar Akun</button>
            <button class="btn-primary" data-action="open-login-from-modal" style="padding:8px 18px">Masuk ke Akun</button>
          </div>
        </div>
      </div>
    `;
  }

  return "";
}

/* ==================================================================
   Framer Motion (Motion.dev) View & Modal Transition Engine
   ================================================================== */
let lastMotionViewKey = null;
let lastMotionTopView = null;
let lastMotionModalKey = null;

const FRAMER_WEIGHTED_EASE = [0.22, 1, 0.36, 1];
const FRAMER_WEIGHTED_BEZIER = "cubic-bezier(0.22, 1, 0.36, 1)";

function getMotionViewKey() {
  return [
    appState.view,
    appState.view === "detail" ? (appState.activeId || "") : "",
    appState.currentUserId,
    appState.view === "home" ? appState.activeHomeTab : "",
    appState.view === "home" && appState.role === "admin" ? appState.adminActiveTab : "",
    appState.view === "home" && appState.role === "admin" && appState.adminActiveTab === "audit" ? appState.adminAuditSubTab : ""
  ].join("::");
}

function getMotionTopViewKey() {
  return `${appState.view}::${appState.view === "detail" ? (appState.activeId || "") : ""}::${appState.currentUserId}`;
}

function prefersReducedMotion() {
  return typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function runFramerViewTransitions() {
  const currentViewKey = getMotionViewKey();
  const currentTopView = getMotionTopViewKey();
  const currentModalKey = appState.activeModal
    ? `${appState.activeModal.type}::${appState.activeModal.qid || appState.activeModal.bid || appState.activeModal.uid || ""}`
    : null;

  const isViewChanged = currentViewKey !== lastMotionViewKey;
  const isTopViewChanged = currentTopView !== lastMotionTopView;
  const isModalOpened = Boolean(currentModalKey && currentModalKey !== lastMotionModalKey);

  lastMotionViewKey = currentViewKey;
  lastMotionTopView = currentTopView;
  lastMotionModalKey = currentModalKey;

  if (isTopViewChanged) {
    window.scrollTo(0, 0);
  }

  if (prefersReducedMotion()) return;

  const hasFramerMotion = typeof window !== "undefined" &&
    window.Motion &&
    typeof window.Motion.animate === "function";

  // 1. Transisi Masuk Antar View (Fade-In & Slide-Up Halus + Berbobot)
  if (isViewChanged) {
    const stageEl = document.getElementById("view-motion-stage");
    if (stageEl) {
      const cardSelector = ".question-card, .answer-card, .stat-card, .bimbingan-card, .account-card, .page-card, .compare-card, .feature-box, .role-card-item, .demo-login-card, .auth-card, .clean-step-card, .clean-topic-card, .clean-preview-card";
      const allCards = Array.from(stageEl.querySelectorAll(cardSelector));
      const topCards = allCards
        .filter(el => !el.parentElement || !el.parentElement.closest(cardSelector))
        .slice(0, 10);

      try {
        if (hasFramerMotion) {
          const { animate, stagger } = window.Motion;

          animate(
            stageEl,
            { opacity: [0, 1], y: [22, 0], scale: [0.992, 1] },
            { duration: 0.48, ease: FRAMER_WEIGHTED_EASE }
          );

          if (topCards.length > 0) {
            animate(
              topCards,
              { opacity: [0, 1], y: [16, 0] },
              {
                duration: 0.42,
                delay: typeof stagger === "function" ? stagger(0.045, { startDelay: 0.05 }) : 0.05,
                ease: FRAMER_WEIGHTED_EASE
              }
            );
          }
        } else if (typeof stageEl.animate === "function") {
          // Graceful fallback jika offline (kurva & bobot identik Framer Motion)
          stageEl.animate(
            [
              { opacity: 0, transform: "translateY(22px) scale(0.992)" },
              { opacity: 1, transform: "translateY(0) scale(1)" }
            ],
            { duration: 480, easing: FRAMER_WEIGHTED_BEZIER, fill: "both" }
          );

          topCards.forEach((card, idx) => {
            if (typeof card.animate === "function") {
              card.animate(
                [
                  { opacity: 0, transform: "translateY(16px)" },
                  { opacity: 1, transform: "translateY(0)" }
                ],
                { duration: 420, delay: 50 + idx * 45, easing: FRAMER_WEIGHTED_BEZIER, fill: "both" }
              );
            }
          });
        }
      } catch (e) {
        stageEl.style.opacity = "1";
        stageEl.style.transform = "none";
      }
    }
  }

  // 2. Transisi Masuk Modal Internal (Fade-In & Slide-Up Halus, hanya saat pertama dibuka)
  if (isModalOpened) {
    const overlayEl = document.querySelector(".modal-overlay");
    const cardEl = document.querySelector(".modal-card");

    try {
      if (hasFramerMotion) {
        const { animate } = window.Motion;
        if (overlayEl) {
          animate(overlayEl, { opacity: [0, 1] }, { duration: 0.22, ease: "easeOut" });
        }
        if (cardEl) {
          animate(
            cardEl,
            { opacity: [0, 1], y: [22, 0], scale: [0.96, 1] },
            { duration: 0.38, ease: FRAMER_WEIGHTED_EASE }
          );
        }
      } else {
        if (overlayEl && typeof overlayEl.animate === "function") {
          overlayEl.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, easing: "ease-out", fill: "both" });
        }
        if (cardEl && typeof cardEl.animate === "function") {
          cardEl.animate(
            [
              { opacity: 0, transform: "translateY(22px) scale(0.96)" },
              { opacity: 1, transform: "translateY(0) scale(1)" }
            ],
            { duration: 380, easing: FRAMER_WEIGHTED_BEZIER, fill: "both" }
          );
        }
      }
    } catch (e) {}
  }
}

/* ==================================================================
   TAMPILAN DEPAN MINIMALIS SESUAI MOCKUP GAMBAR
   DENGAN TONE WARNA RESMI: BIRU ROYAL & KUNING EMAS TANYA BARIS
   ================================================================== */
function renderMockupLandingPage() {
  const isDark = appState.isDark;
  const activeLandingTag = appState.landingActiveTag || "Struktur Data";

  const kataKunciTopik = {
    "Struktur Data": ["struktur data", "strukturdata", "struktur-data", "algoritma", "rekursi", "array"],
    "Python": ["python"],
    "Java": ["java", "oop", "javaoop"],
    "Jaringan": ["jaringan", "network", "networking"],
  };
  const kataKunci = kataKunciTopik[activeLandingTag] || [];
  const displayedCards = appState.questions
    .filter(q => q.tags.some(t => kataKunci.includes(t)))
    .slice(0, 3)
    .map(q => ({ realId: q.id, tag: q.tags.find(t => kataKunci.includes(t)), title: q.title, author: q.author, solutions: q.answers.length }));

  return `
    <div class="clean-landing-wrap">
      <!-- Navbar Bersih Minimalis Sesuai Mockup -->
      <header class="clean-nav">
        <div class="clean-nav-inner">
          <div class="clean-brand" data-action="go-landing">
            <div class="clean-logo-box">T</div>
            <span class="clean-brand-name">Tanya <span style="color:var(--accent)">Baris</span></span>
          </div>

          <nav class="clean-nav-links">
            <a href="#topik-populer" class="clean-nav-link">Cari Solusi</a>
            <a href="#cara-kerja" class="clean-nav-link">Tutor</a>
            <button class="clean-nav-link" data-action="go-ask">Mulai Tanya</button>
          </nav>

          <div class="clean-nav-actions">
            <button class="topbar-action-btn" data-action="toggle-theme" title="Ganti Mode Tampilan" style="padding:7px 11px;border-radius:8px;border:1px solid var(--border);background:var(--panelAlt)">
              ${isDark ? renderIcon("sun", { size: 14, color: "var(--accentYellow)" }) : renderIcon("moon", { size: 14, color: "var(--accent)" })}
            </button>
            <button class="btn-clean-primary" data-action="go-register">Daftar</button>
            <button class="btn-clean-outline" data-action="go-login">Masuk</button>
          </div>
        </div>
      </header>

      <!-- Hero Section (2 Kolom) -->
      <section class="clean-hero-section">
        <div class="clean-hero-grid">
          <!-- Kolom Kiri: Teks Headline & Tombol -->
          <div>
            <h1 class="clean-hero-title">
              Tanya Baris,<br>
              Temukan Jawaban<br>
              <span style="color:var(--accent)">Kodingmu!</span>
            </h1>
            <p class="clean-hero-sub">
              Peer tutoring untuk mahasiswa Teknik Informatika, pemecahan kendala koding terarah bersama peer tutor siaga dan dosen verifikator.
            </p>
            <div class="clean-hero-cta">
              <button class="btn-clean-primary lg" data-action="go-ask">Mulai Bertanya</button>
              <button class="btn-clean-yellow lg" data-action="browse-as-guest">Lihat Forum</button>
            </div>
          </div>

          <!-- Kolom Kanan: Interactive Preview Card dengan Background Garis Kertas -->
          <div class="clean-preview-wrapper">
            <div class="clean-grid-backdrop"></div>
            <div class="clean-preview-card">
              <div class="preview-card-header">
                <div class="preview-avatar">
                  ${renderIcon("user", { size: 16, color: "var(--accent)" })}
                </div>
                <div class="preview-author-info">
                  <div class="preview-author-name">Usmar</div>
                  <div class="preview-timestamp">2 Januari, 23:28</div>
                </div>
              </div>

              <h3 class="preview-question-title">Bagaimana cara menyisipkan Node di Linked List?</h3>

              <div class="preview-code-box">
                <pre><code>def insert_at_beginning(self, data):
    data = data
    data = insert.load(1)
    data = data(1)
    return data</code></pre>
              </div>

              <div class="preview-verified-badge">
                ${renderIcon("checkCircle", { size: 13, color: "var(--success)" })}
                <span>1 Jawaban Terverifikasi</span>
              </div>

              <div class="preview-reply-box">
                <div class="preview-reply-head">
                  <div style="display:flex;align-items:center;gap:6px">
                    <div class="preview-avatar small">
                      ${renderIcon("user", { size: 12, color: "var(--accent)" })}
                    </div>
                    <span style="font-weight:700;font-size:12px;color:var(--text)">Helpful Reply</span>
                  </div>
                  <span style="color:var(--success);display:flex">
                    ${renderIcon("check", { size: 14, strokeWidth: 2.6 })}
                  </span>
                </div>
                <p class="preview-reply-text">
                  Bagaimana cara menyisipkan Node di awal tanpa merusak pointer penunjuk dari linked list?
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Section: Cara Kerja (3 Kolom Wireframe Sesuai Mockup) -->
      <section id="cara-kerja" class="clean-section-wrap">
        <h2 class="clean-section-heading">Cara Kerja</h2>
        <div class="clean-steps-grid">
          <!-- Step 1 -->
          <div class="clean-step-card">
            <div class="clean-step-title">
              <span class="clean-step-num">1</span> Tanyakan Error-mu
            </div>
            <div class="mockup-wireframe-box">
              <div class="wireframe-window-bar">
                <span style="background:var(--accent)"></span>
                <span style="background:var(--accentYellow)"></span>
                <span style="background:var(--success)"></span>
              </div>
              <div class="wireframe-rect-placeholder">
                <div class="wireframe-x-lines"></div>
                <div style="font-size:11px;color:var(--accent);z-index:1;font-weight:700;background:var(--panel);padding:3px 8px;border-radius:5px;border:1px solid var(--border)">
                  ${renderIcon("code2", { size: 12 })} Form Kodingan
                </div>
              </div>
            </div>
          </div>

          <!-- Step 2 -->
          <div class="clean-step-card">
            <div class="clean-step-title">
              <span class="clean-step-num">2</span> Diskusikan Bersama Peer Tutor
            </div>
            <div class="mockup-wireframe-box">
              <div class="wireframe-chat-item left">
                <div class="wireframe-avatar-circle" style="border-color:var(--accent)"></div>
                <div class="wireframe-bubble"></div>
              </div>
              <div class="wireframe-chat-item right">
                <div class="wireframe-bubble tutor"></div>
                <div class="wireframe-avatar-circle" style="border-color:var(--accentYellow)"></div>
              </div>
              <div class="wireframe-chat-input-bar">
                <div class="wireframe-avatar-circle small"></div>
                <div class="wireframe-input-line"></div>
                <div class="wireframe-send-arrow">›</div>
              </div>
            </div>
          </div>

          <!-- Step 3 -->
          <div class="clean-step-card">
            <div class="clean-step-title">
              <span class="clean-step-num">3</span> Selesaikan Kodinganmu
            </div>
            <div class="mockup-wireframe-box">
              <div class="wireframe-window-bar">
                <span style="background:var(--border)"></span>
                <span style="background:var(--border)"></span>
                <span style="background:var(--border)"></span>
              </div>
              <div class="wireframe-editor-lines">
                <div class="editor-code-snippet">
                  <div style="color:var(--accent);font-weight:700">def solve_problem():</div>
                  <div>&nbsp;&nbsp;test_passed = True</div>
                  <div style="color:var(--success);font-weight:700">&nbsp;&nbsp;return SUCCESS</div>
                </div>
                <div class="wireframe-success-badge">
                  ${renderIcon("check", { size: 18, strokeWidth: 3, color: "var(--success)" })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Section: Telusuri Topik Populer (In-Place Interaktif) -->
      <section id="topik-populer" class="clean-section-wrap" style="padding-top:10px">
        <div class="clean-topics-header">
          <div style="display:flex;align-items:center;gap:18px;flex-wrap:wrap">
            <h2 class="clean-section-heading" style="margin:0">Telusuri Topik Populer</h2>
            <div class="clean-tags-row">
              <button class="clean-tag-btn ${activeLandingTag === 'Struktur Data' ? 'active' : ''}" data-action="filter-landing-topic" data-tag="Struktur Data">#StrukturData</button>
              <button class="clean-tag-btn ${activeLandingTag === 'Python' ? 'active' : ''}" data-action="filter-landing-topic" data-tag="Python">#Python</button>
              <button class="clean-tag-btn ${activeLandingTag === 'Java' ? 'active' : ''}" data-action="filter-landing-topic" data-tag="Java">#JavaOOP</button>
              <button class="clean-tag-btn ${activeLandingTag === 'Jaringan' ? 'active' : ''}" data-action="filter-landing-topic" data-tag="Jaringan">#Jaringan</button>
            </div>
          </div>
          <button class="btn-clean-outline" data-action="browse-as-guest">
            Masuk ke Feed Utama →
          </button>
        </div>

        <!-- 3 Cards Diskusi Populer (Berganti In-Place Sesuai Tag yang Diklik) -->
        <div class="clean-topic-cards-grid">
          ${displayedCards.map(q => `
            <div class="clean-topic-card" data-action="open-question" data-id="${escapeAttr(q.realId)}">
              <div>
                <div class="mockup-wireframe-box" style="min-height:90px;height:90px;margin-bottom:12px;background:var(--panelAlt)">
                  <div class="wireframe-x-lines"></div>
                  <div style="font-size:11px;color:var(--accent);font-weight:700;z-index:1;background:var(--panel);padding:3px 9px;border-radius:5px;border:1px solid var(--border)">
                    # ${escapeHtml(q.tag)}
                  </div>
                </div>
                <h4 style="font-size:14px;font-weight:700;color:var(--text);margin:0 0 8px;line-height:1.4;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">
                  ${escapeHtml(q.title)}
                </h4>
              </div>
              <div style="display:flex;align-items:center;justify-content:space-between;padding-top:10px;border-top:1px solid var(--border);font-size:11.5px;color:var(--textMuted)">
                <span>${escapeHtml(q.author)}</span>
                <span style="color:var(--accent);font-weight:700">${q.solutions} Solusi</span>
              </div>
            </div>
          `).join("") || `<div class="empty-state" style="grid-column:1/-1">Belum ada pertanyaan untuk topik ini. Jadilah yang pertama bertanya!</div>`}
        </div>
      </section>

      <!-- Footer Minimalis Sesuai Mockup (Full-Width) -->
      <footer style="border-top:1px solid var(--border);padding:24px 0;margin-top:40px;background:var(--panelAlt);font-size:12.5px;color:var(--textMuted);width:100%">
        <div style="width:100%;max-width:100%;margin:0;padding:0 clamp(18px, 3.5vw, 64px);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:14px;box-sizing:border-box">
          <div>
            <strong>Tanya Baris</strong> © 2026 • Program Studi Teknik Informatika UIN Syarif Hidayatullah Jakarta
          </div>
          <div style="display:flex;gap:16px">
            <a href="#" data-action="go-landing" style="color:var(--textMuted);text-decoration:none">Ke Atas ↑</a>
            <a href="#" data-action="browse-as-guest" style="color:var(--accent);text-decoration:none">Feed Utama</a>
            <a href="#" data-action="go-login" style="color:var(--accent);text-decoration:none">Masuk</a>
            <a href="#" data-action="go-register" style="color:var(--accentYellow);text-decoration:none">Daftar</a>
          </div>
        </div>
      </footer>
    </div>
  `;
}

function renderLoginPage() {
  const isDark = appState.isDark;

  return `
    <div class="auth-page-wrap">
      <div class="auth-card">
        <!-- Brand & Back Button -->
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px">
          <button class="back-btn" data-action="go-landing" style="font-size:12.5px;padding:6px 12px">
            ${renderIcon("arrowLeft", { size: 14 })} Tampilan Depan
          </button>
          <button class="topbar-action-btn" data-action="toggle-theme" title="Ganti Mode Tampilan" style="padding:6px 10px;border-radius:8px;border:1px solid var(--border);background:var(--panelAlt)">
            ${isDark ? renderIcon("sun", { size: 14, color: "var(--accentYellow)" }) : renderIcon("moon", { size: 14, color: "var(--accent)" })}
          </button>
        </div>

        <div class="auth-header">
          <div class="logo-mark" style="background:var(--accent);color:#fff;font-weight:900;padding:8px 14px;border-radius:12px;font-size:18px;display:inline-block;margin-bottom:8px">TB</div>
          <h2>Masuk ke Tanya Baris</h2>
          <p>Akses akun mahasiswa penanya, peer tutor, dosen verifikator, atau admin prodi.</p>
        </div>

        <!-- Manual Login Form -->
        <div style="display:flex;flex-direction:column;gap:14px;margin-top:10px">
          <div>
            <label class="modal-label" for="login-email">Alamat Email <span style="color:var(--danger)">*</span></label>
            <input type="email" id="login-email" autocomplete="email" placeholder="Contoh: nama@mhs.uinjkt.ac.id" />
          </div>

          <div>
            <label class="modal-label" for="login-password">Kata Sandi</label>
            <input type="password" id="login-password" class="modal-input" autocomplete="current-password" placeholder="Masukkan kata sandi" style="width:100%;padding:10px 12px;font-size:13.5px" />
          </div>

          <button class="btn-primary" data-action="submit-login" style="padding:12px;font-size:14px;font-weight:700;margin-top:6px;width:100%">
            ${renderIcon("logIn", { size: 16 })} Masuk ke Tanya Baris
          </button>
        </div>

        <div class="auth-footer-links">
          <div>
            Belum punya akun? <a href="#" data-action="go-register" style="color:var(--accent);font-weight:700;text-decoration:none">Daftar Akun Baru di sini</a>
          </div>
          <div>
            Hanya ingin melihat-lihat? <a href="#" data-action="browse-as-guest" style="color:var(--accentYellowText);font-weight:700;text-decoration:none">Jelajahi sebagai Mode Tamu (Tanpa Akun)</a>
          </div>
          <div>
            <a href="#" data-action="go-landing" style="color:var(--textMuted);text-decoration:none">← Kembali ke Tampilan Depan</a>
          </div>
        </div>
      </div>
      <div class="auth-campus-badge">
        ${renderIcon("sparkles", { size: 12, color: "var(--accentYellow)" })} Kampus UIN Syarif Hidayatullah Jakarta
      </div>
    </div>
  `;
}

function renderRegisterPage() {
  const isDark = appState.isDark;

  return `
    <div class="auth-page-wrap">
      <div class="auth-card" style="max-width:540px">
        <!-- Brand & Back Button -->
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px">
          <button class="back-btn" data-action="go-landing" style="font-size:12.5px;padding:6px 12px">
            ${renderIcon("arrowLeft", { size: 14 })} Tampilan Depan
          </button>
          <button class="topbar-action-btn" data-action="toggle-theme" title="Ganti Mode Tampilan" style="padding:6px 10px;border-radius:8px;border:1px solid var(--border);background:var(--panelAlt)">
            ${isDark ? renderIcon("sun", { size: 14, color: "var(--accentYellow)" }) : renderIcon("moon", { size: 14, color: "var(--accent)" })}
          </button>
        </div>

        <div class="auth-header">
          <div class="logo-mark" style="background:var(--accentYellow);color:#161a23;font-weight:900;padding:8px 14px;border-radius:12px;font-size:18px;display:inline-block;margin-bottom:8px">TB</div>
          <h2>Pendaftaran Akun Baru</h2>
          <p>Daftarkan akun sivitas akademika TI UIN Syarif Hidayatullah Jakarta untuk bimbingan belajar coding.</p>
        </div>

        <div style="display:flex;flex-direction:column;gap:13px">
          <div>
            <label class="modal-label" for="reg-name">Nama Lengkap Mahasiswa <span style="color:var(--danger)">*</span></label>
            <input type="text" id="reg-name" class="form-input" placeholder="Contoh: Muhammad Haikal Azhar" style="width:100%;padding:9px 12px;font-size:13.5px" />
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
            <div>
              <label class="modal-label" for="reg-nim">NIM / NIP <span style="color:var(--danger)">*</span></label>
              <input type="text" id="reg-nim" class="form-input" placeholder="Contoh: 11230910000088" style="width:100%;padding:9px 12px;font-size:13.5px" />
            </div>
            <div>
              <label class="modal-label" for="reg-kelas">Kelas / Semester</label>
              <input type="text" id="reg-kelas" class="form-input" placeholder="Contoh: TI-3A (Semester 3)" value="Teknik Informatika 3-A" style="width:100%;padding:9px 12px;font-size:13.5px" />
            </div>
          </div>

          <div>
            <label class="modal-label" for="reg-email">Alamat Email Kampus (@uinjkt.ac.id) <span style="color:var(--danger)">*</span></label>
            <input type="email" id="reg-email" class="form-input" placeholder="Contoh: haikal.azhar23@mhs.uinjkt.ac.id" style="width:100%;padding:9px 12px;font-size:13.5px" />
          </div>

          <div>
            <label class="modal-label" for="reg-role">Pilihan Peran di Sistem <span style="color:var(--danger)">*</span></label>
            <select id="reg-role" class="form-input" style="width:100%;padding:9px 12px;font-size:13.5px">
              <option value="penanya" selected>Mahasiswa Penanya (Tutee) — Akun Langsung Aktif</option>
              <option value="tutor">Peer Tutor Mahasiswa — Memerlukan Verifikasi Admin Prodi</option>
            </select>
            <div style="font-size:12px;color:var(--textMuted);margin-top:5px;line-height:1.45">
              * <em>Catatan:</em> Akun Penanya langsung aktif setelah mendaftar. Akun Peer Tutor diverifikasi terlebih dahulu oleh Administrator Program Studi sebelum aktif.
            </div>
          </div>

          <div>
            <label class="modal-label" for="reg-specialty">Fokus Minat Bahasa Pemrograman / Bio</label>
            <input type="text" id="reg-specialty" class="form-input" placeholder="Contoh: JavaScript, Python, React, Struktur Data & Algoritma" style="width:100%;padding:9px 12px;font-size:13.5px" />
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
            <div>
              <label class="modal-label" for="reg-pass">Kata Sandi <span style="color:var(--danger)">*</span></label>
              <input type="password" id="reg-pass" class="modal-input" autocomplete="new-password" placeholder="Minimal 6 karakter" style="width:100%;padding:9px 12px;font-size:13.5px" />
            </div>
            <div>
              <label class="modal-label" for="reg-pass2">Konfirmasi Sandi <span style="color:var(--danger)">*</span></label>
              <input type="password" id="reg-pass2" class="modal-input" autocomplete="new-password" placeholder="Minimal 6 karakter" style="width:100%;padding:9px 12px;font-size:13.5px" />
            </div>
          </div>

          <button class="btn-primary" data-action="submit-register" style="padding:12px;font-size:14px;font-weight:700;margin-top:8px;width:100%">
            ${renderIcon("userPlus", { size: 16 })} Daftarkan Akun Baru
          </button>
        </div>

        <div class="auth-footer-links">
          <div>
            Sudah memiliki akun? <a href="#" data-action="go-login" style="color:var(--accent);font-weight:700;text-decoration:none">Masuk di sini</a>
          </div>
          <div>
            Hanya ingin melihat-lihat? <a href="#" data-action="browse-as-guest" style="color:var(--accentYellowText);font-weight:700;text-decoration:none">Jelajahi sebagai Mode Tamu (Tanpa Akun)</a>
          </div>
          <div>
            <a href="#" data-action="go-landing" style="color:var(--textMuted);text-decoration:none">← Kembali ke Tampilan Depan</a>
          </div>
        </div>
      </div>
      <div class="auth-campus-badge">
        ${renderIcon("sparkles", { size: 12, color: "var(--accentYellow)" })} Kampus UIN Syarif Hidayatullah Jakarta
      </div>
    </div>
  `;
}

function render() {
  document.documentElement.setAttribute("data-theme", appState.isDark ? "dark" : "light");
  document.body.setAttribute("data-theme", appState.isDark ? "dark" : "light");

  // Jika view adalah landing page, login page, atau register page: render full page
  if (appState.view === "landing") {
    document.getElementById("app").innerHTML = `
      <div class="view-motion-stage" id="view-motion-stage">
        ${renderMockupLandingPage()}
      </div>
      ${renderModal()}
    `;
    wireInputs();
    runFramerViewTransitions();
    return;
  }

  if (appState.view === "login") {
    document.getElementById("app").innerHTML = `
      <div class="view-motion-stage" id="view-motion-stage">
        ${renderLoginPage()}
      </div>
      ${renderModal()}
    `;
    wireInputs();
    runFramerViewTransitions();
    return;
  }

  if (appState.view === "register") {
    document.getElementById("app").innerHTML = `
      <div class="view-motion-stage" id="view-motion-stage">
        ${renderRegisterPage()}
      </div>
      ${renderModal()}
    `;
    wireInputs();
    runFramerViewTransitions();
    return;
  }

  let pageBody = "";
  if (appState.view === "home") pageBody = renderHome();
  else if (appState.view === "detail") pageBody = renderDetail();
  else if (appState.view === "ask") pageBody = renderAsk();
  else if (appState.view === "profile") pageBody = renderProfilePage();
  else if (appState.view === "settings") pageBody = renderSettingsPage();
  else if (appState.view === "bimbingan") pageBody = renderBimbinganPage();

  document.getElementById("app").innerHTML = `
    ${renderTopBar()}
    <div class="app-shell ${appState.sidebarOpen ? "" : "sidebar-closed"}">
      <div class="sidebar-backdrop" data-action="close-sidebar"></div>
      ${renderSidebar()}
      <main class="content-area">
        ${renderNotification()}
        <div class="view-motion-stage" id="view-motion-stage">
          ${pageBody}
        </div>
      </main>
    </div>
    ${renderModal()}
  `;

  wireInputs();
  runFramerViewTransitions();
}

function aturTampilanTombol(selectorTombol, kondisiAktif, kunciDisabled = false) {
  const tombol = document.querySelector(selectorTombol);
  if (!tombol) return;
  if (kunciDisabled) tombol.disabled = !kondisiAktif;
  tombol.style.background = kondisiAktif ? "var(--accent)" : "var(--panelAlt)";
  tombol.style.color = kondisiAktif ? "var(--accentText)" : "var(--textFaint)";
  tombol.style.cursor = (kondisiAktif || !kunciDisabled) ? "pointer" : "not-allowed";
}

// Mengembalikan elemen hanya jika belum dipasangi listener
function ambilInputBaru(elementId) {
  const el = document.getElementById(elementId);
  if (!el || el.dataset.terpasang) return null;
  el.dataset.terpasang = "1";
  return el;
}

// Memperbarui isi halaman TANPA mengganti kolom yang sedang diketik.
// Keyboard HP menyusun kata sebelum spasi; jika kolomnya dibuat ulang, teksnya hilang.
function perbaruiSekitarInput(elementId) {
  const panggung = document.getElementById("view-motion-stage");
  const wadah = document.createElement("div");
  wadah.innerHTML = appState.view === "ask" ? renderAsk() : appState.view === "detail" ? renderDetail() : renderHome();
  let lama = document.getElementById(elementId);
  let baru = wadah.querySelector(`#${elementId}`);
  if (!panggung || !lama || !baru) { render(); return; }

  while (lama !== panggung) {
    const induk = lama.parentElement;
    while (lama.previousSibling) lama.previousSibling.remove();
    while (lama.nextSibling) lama.nextSibling.remove();
    while (baru.previousSibling) induk.insertBefore(baru.previousSibling, induk.firstChild);
    while (baru.nextSibling) induk.appendChild(baru.nextSibling);
    lama = induk;
    baru = baru.parentElement;
  }
  wireInputs();
}

function wireInputs() {
  const searchInput = ambilInputBaru("search-input");
  if (searchInput) {
    searchInput.addEventListener("input", e => {
      appState.search = e.target.value;
      perbaruiSekitarInput("search-input");
    });
  }

  const adminLogSelect = ambilInputBaru("admin-log-user-select");
  if (adminLogSelect) {
    adminLogSelect.addEventListener("change", e => {
      appState.adminLogUserFilter = e.target.value;
      render();
    });
  }

  const adminAuditActionSelect = ambilInputBaru("admin-audit-action-select");
  if (adminAuditActionSelect) {
    adminAuditActionSelect.addEventListener("change", e => {
      appState.adminAuditActionFilter = e.target.value;
      render();
    });
  }

  const adminAuditUserSelect = ambilInputBaru("admin-audit-user-select");
  if (adminAuditUserSelect) {
    adminAuditUserSelect.addEventListener("change", e => {
      appState.adminAuditUserFilter = e.target.value;
      render();
    });
  }

  const answerBodyInput = ambilInputBaru("answer-body-input");
  if (answerBodyInput) {
    answerBodyInput.addEventListener("input", e => {
      appState.answerBody = e.target.value;
      aturTampilanTombol('[data-action="submit-answer"]', appState.answerBody.trim().length > 0, true);
    });
  }

  const answerCodeInput = ambilInputBaru("answer-code-input");
  if (answerCodeInput) {
    answerCodeInput.addEventListener("input", e => { appState.answerCode = e.target.value; perbaruiSekitarInput("answer-code-input"); });
  }

  const answerLangSelect = ambilInputBaru("answer-lang-select");
  if (answerLangSelect) {
    answerLangSelect.addEventListener("change", e => { appState.answerLang = e.target.value; render(); });
  }

  const askTitle = ambilInputBaru("ask-title");
  if (askTitle) {
    askTitle.addEventListener("input", e => {
      appState.ask.title = e.target.value;
      perbaruiSekitarInput("ask-title");
    });
  }

  const askTags = ambilInputBaru("ask-tags");
  if (askTags) askTags.addEventListener("input", e => { appState.ask.tags = e.target.value; });

  const askBody = ambilInputBaru("ask-body");
  if (askBody) {
    askBody.addEventListener("input", e => {
      appState.ask.body = e.target.value;
      aturTampilanTombol('[data-action="submit-question"]', appState.ask.title.trim().length > 0 && appState.ask.body.trim().length > 0, false);
    });
  }

  const askLang = ambilInputBaru("ask-lang");
  if (askLang) askLang.addEventListener("change", e => { appState.ask.lang = e.target.value; render(); });

  const askCode = ambilInputBaru("ask-code");
  if (askCode) askCode.addEventListener("input", e => { appState.ask.code = e.target.value; perbaruiSekitarInput("ask-code"); });
}

function renderHomeInPlace() {
  const content = document.querySelector(".content-area");
  if (content) content.innerHTML = `${renderNotification()}<div class="view-motion-stage" id="view-motion-stage">${renderHome()}</div>`;
  else render();
  const el = document.getElementById("search-input");
  if (el) { el.focus(); el.selectionStart = el.selectionEnd = el.value.length; }
  wireInputs();
}

function restoreFocus(elementId) {
  const el = document.getElementById(elementId);
  if (el) { el.focus(); el.selectionStart = el.selectionEnd = el.value.length; }
}

function resetAnswerForm() {
  appState.answerBody = "";
  appState.answerCode = "";
  appState.answerLang = "python";
  appState.showCodeField = false;
}

function resetAskForm() {
  appState.ask = { title: "", tags: "", body: "", lang: "python", code: "" };
}

/* ==================================================================
   Event Delegation Handler Terpusat
   ================================================================== */
document.addEventListener("click", async e => {
  const target = e.target.closest("[data-action]");

  // Tutup menu dropdown profil jika klik di luar dropdown
  if (appState.showProfileMenu) {
    const isInsideDropdown = e.target.closest(".user-nav-dropdown-wrap");
    if (!isInsideDropdown) {
      appState.showProfileMenu = false;
      render();
      if (!target) return;
    }
  }

  // Tutup dropdown notifikasi jika klik di luar dropdown notifikasi
  if (appState.showNotifDropdown) {
    const isInsideNotif = e.target.closest(".notif-wrapper");
    if (!isInsideNotif) {
      appState.showNotifDropdown = false;
      render();
      if (!target) return;
    }
  }

  if (!target) return;
  const action = target.getAttribute("data-action");

  // Jika di layar HP / tablet (<= 900px), tutup otomatis drawer sidebar saat memilih menu
  if (typeof window !== "undefined" && window.innerWidth <= 900) {
    if (target.closest(".sidebar-nav-item, .sidebar-user-btn, [data-action='go-home'], [data-action='go-bimbingan'], [data-action='go-profile'], [data-action='go-settings'], [data-action='go-landing']")) {
      appState.sidebarOpen = false;
    }
  }

  switch (action) {
    case "dismiss-notification":
      appState.notification = null;
      render();
      break;

    // Navigasi Tampilan Depan (Landing Page) & Autentikasi
    case "go-landing":
      appState.view = "landing";
      render();
      break;

    case "browse-as-guest":
      enterAsGuest();
      break;

    case "go-login":
      appState.view = "login";
      render();
      break;

    case "go-register":
      appState.view = "register";
      render();
      break;

    case "logout":
      await logoutUser();
      break;

    case "submit-login": {
      const email = document.getElementById("login-email").value.trim();
      const password = document.getElementById("login-password").value;
      if (!email || !password) {
        tampilkanError("Email dan kata sandi wajib diisi.");
        break;
      }
      target.disabled = true;
      try {
        await loginUser(email, password);
      } catch (err) {
        tampilkanError(pesanError(err));
      }
      target.disabled = false;
      break;
    }

    case "submit-register": {
      const isi = id => document.getElementById(id).value;
      target.disabled = true;
      try {
        await registerUser({
          name: isi("reg-name").trim(),
          nimNip: isi("reg-nim").trim(),
          kelas: isi("reg-kelas").trim(),
          email: isi("reg-email").trim(),
          role: isi("reg-role"),
          bio: isi("reg-specialty").trim(),
          password: isi("reg-pass"),
          password2: isi("reg-pass2"),
        });
      } catch (err) {
        tampilkanError(pesanError(err));
      }
      target.disabled = false;
      break;
    }

    case "open-login-from-modal":
      closeModal();
      appState.view = "login";
      render();
      break;

    case "open-register-from-modal":
      closeModal();
      appState.view = "register";
      render();
      break;

    case "guest-rate-prompt":
      openModal({
        type: "auth-required",
        actionText: "memberikan rating bintang pada solusi jawaban peer tutor"
      });
      break;

    // Pusat Notifikasi
    case "toggle-notif-dropdown":
      appState.showNotifDropdown = !appState.showNotifDropdown;
      appState.showProfileMenu = false;
      render();
      break;

    case "mark-all-notifs-read": {
      const ok = await kirimKeDb(() => db.from("notifications").update({ read: true }).eq("read", false));
      if (ok) render();
      break;
    }

    case "open-notif-target": {
      const nid = target.getAttribute("data-nid");
      const lType = target.getAttribute("data-type");
      const tId = target.getAttribute("data-target");

      appState.showNotifDropdown = false;
      if (lType === "detail" && tId) {
        appState.activeId = tId;
        appState.view = "detail";
        resetAnswerForm();
      } else if (lType === "bimbingan") {
        appState.view = "bimbingan";
      } else {
        appState.view = "home";
      }
      render();
      await db.from("notifications").update({ read: true }).eq("id", nid);
      segarkanData();
      break;
    }

    // Navigasi Menu Profil Kiri Atas
    case "toggle-profile-menu":
      appState.showProfileMenu = !appState.showProfileMenu;
      render();
      break;

    case "toggle-sidebar":
      appState.sidebarOpen = !appState.sidebarOpen;
      render();
      break;

    case "close-sidebar":
      appState.sidebarOpen = false;
      render();
      break;

    // Tutup / Buka Accordion Topik & Bahasa Koding di Sidebar
    case "toggle-tags-accordion":
      appState.tagsExpanded = !appState.tagsExpanded;
      render();
      break;

    case "go-profile":
      appState.showProfileMenu = false;
      appState.view = "profile";
      render();
      break;

    case "go-settings":
      appState.showProfileMenu = false;
      appState.view = "settings";
      render();
      break;

    // Layanan Bimbingan Belajar Coding (1-on-1 Mentoring)
    case "go-bimbingan":
      appState.showProfileMenu = false;
      appState.view = "bimbingan";
      render();
      segarkanData();
      break;

    // Modal Controls
    case "close-modal":
      closeModal();
      break;

    case "close-modal-backdrop":
      if (e.target && e.target.classList && e.target.classList.contains("modal-overlay")) {
        closeModal();
      }
      break;

    case "select-modal-star": {
      const star = parseInt(target.getAttribute("data-star"), 10);
      if (appState.activeModal) {
        appState.activeModal.selectedStars = star;
        render();
      }
      break;
    }

    case "set-audit-subtab": {
      const subtab = target.getAttribute("data-subtab");
      appState.adminAuditSubTab = subtab;
      appState.adminAuditActionFilter = "all";
      render();
      break;
    }

    // 1. Permohonan Bimbingan Belajar Coding dari Mahasiswa Penanya ke Peer Tutor (Menggunakan Modal Kustom)
    case "open-request-bimbingan":
    case "open-book-bimbingan": {
      if (!appState.isLoggedIn) {
        openModal({
          type: "auth-required",
          actionText: "membuat jadwal permohonan bimbingan belajar coding bersama peer tutor"
        });
        break;
      }
      openModal({
        type: "request-bimbingan"
      });
      break;
    }

    case "submit-request-bimbingan": {
      const topik = document.getElementById("modal-bim-topik").value.trim();
      const tutorId = document.getElementById("modal-bim-tutor").value;
      if (!topik) {
        tampilkanError("Topik / kendala koding yang ingin Anda pelajari wajib diisi!");
        break;
      }
      if (!tutorId) {
        tampilkanError("Belum ada peer tutor aktif yang bisa dipilih.");
        break;
      }
      const dataBaru = {
        tutor_id: tutorId,
        topik: topik,
        bahasa: document.getElementById("modal-bim-bahasa").value,
        preferensi_waktu: document.getElementById("modal-bim-waktu").value.trim() || "Fleksibel",
        catatan: document.getElementById("modal-bim-catatan").value.trim(),
      };
      if (!(await kirimKeDb(() => db.from("bimbingan").insert(dataBaru)))) break;
      appState.notification = `Permintaan bimbingan <strong>${escapeHtml(topik)}</strong> berhasil dikirim! Menunggu tutor menetapkan jadwal resmi.`;
      closeModal();
      break;
    }

    // 2. Mahasiswa Tutor Menentukan & Memberi Jadwal Bimbingan Belajar Coding (Menggunakan Modal Kustom)
    case "tutor-set-jadwal": {
      const bid = target.getAttribute("data-bid");
      const session = appState.bimbinganList.find(b => b.id === bid);
      if (!session) break;

      const saranWaktu = session.preferensiWaktu || "Fleksibel";
      const defaultJadwal = (session.jadwal && !session.jadwal.startsWith("Menunggu")) ? session.jadwal : "";
      const defaultTempat = (session.tempat && !session.tempat.includes("Ditentukan")) ? session.tempat : "";
      const defaultMeet = session.meetUrl || "";

      openModal({
        type: "tutor-set-jadwal",
        bid: bid,
        topik: session.topik,
        tutee: session.tutee,
        preferensiWaktu: saranWaktu,
        defaultJadwal: defaultJadwal,
        defaultTempat: defaultTempat,
        defaultMeet: defaultMeet
      });
      break;
    }

    case "submit-tutor-jadwal": {
      const modal = appState.activeModal;
      if (!modal || !modal.bid) break;
      const jadwal = document.getElementById("modal-jadwal-waktu").value.trim();
      const tempat = document.getElementById("modal-jadwal-tempat").value.trim() || "Google Meet";
      const meet = document.getElementById("modal-jadwal-meet").value.trim();
      if (!jadwal) {
        tampilkanError("Tanggal & jam bimbingan resmi wajib diisi!");
        break;
      }
      if (meet && !meet.startsWith("https://")) {
        tampilkanError("Tautan Google Meet harus diawali https://");
        break;
      }
      if (!(await kirimKeDb(() => db.rpc("tetapkan_jadwal", { p_id: modal.bid, p_jadwal: jadwal, p_tempat: tempat, p_meet: meet })))) break;
      appState.notification = `Jadwal bimbingan <strong>${escapeHtml(modal.topik)}</strong> ditetapkan pada <strong>${escapeHtml(jadwal)}</strong>!`;
      closeModal();
      break;
    }

    case "complete-bimbingan": {
      const bid = target.getAttribute("data-bid");
      if (!(await kirimKeDb(() => db.rpc("selesaikan_bimbingan", { p_id: bid })))) break;
      appState.notification = "Sesi bimbingan telah ditandai selesai. Terima kasih!";
      render();
      break;
    }

    case "cancel-bimbingan": {
      const bid = target.getAttribute("data-bid");
      const session = appState.bimbinganList.find(b => b.id === bid);
      if (!session) break;
      openConfirmModal(
        "Batalkan Bimbingan Belajar Coding?",
        `Apakah Anda yakin ingin membatalkan bimbingan '<strong>${escapeHtml(session.topik)}</strong>'?`,
        "submit-cancel-bimbingan",
        "Ya, Batalkan",
        "btn-danger",
        "alertTriangle"
      );
      appState.activeModal.targetBid = bid;
      break;
    }

    case "submit-cancel-bimbingan": {
      const modal = appState.activeModal;
      if (!modal || !modal.targetBid) break;
      if (!(await kirimKeDb(() => db.from("bimbingan").delete().eq("id", modal.targetBid)))) break;
      appState.notification = "Bimbingan telah dibatalkan.";
      closeModal();
      break;
    }

    // Simpan Perubahan Profil dari Halaman Profile
    case "save-profile": {
      const isi = id => document.getElementById(id).value.trim();
      const uid = appState.currentUserId;
      const nim = isi("prof-nim");
      const profilBaru = { name: isi("prof-name"), kelas: isi("prof-kelas"), semester: isi("prof-semester"), bio: isi("prof-bio") };
      if (profilBaru.name.length < 3) {
        tampilkanError("Nama lengkap minimal harus 3 karakter.");
        break;
      }
      const ok = await kirimKeDb(async () => {
        const hasil = await db.from("profiles").update(profilBaru).eq("id", uid);
        return hasil.error ? hasil : db.from("profile_private").update({ nim_nip: nim }).eq("id", uid);
      });
      if (!ok) break;
      appState.notification = `Profil <strong>${escapeHtml(profilBaru.name)}</strong> berhasil diperbarui!`;
      appState.view = "home";
      render();
      break;
    }

    // Pengaturan Tema
    case "set-theme-dark":
      appState.isDark = true;
      render();
      break;

    case "set-theme-light":
      appState.isDark = false;
      render();
      break;

    case "toggle-theme":
      appState.isDark = !appState.isDark;
      render();
      break;

    // Navigasi Home & Forum
    case "go-home":
      appState.view = "home";
      render();
      segarkanData();
      break;

    case "go-ask":
      if (!appState.isLoggedIn) {
        openModal({
          type: "auth-required",
          actionText: "mengajukan pertanyaan koding baru ke forum"
        });
        break;
      }
      resetAskForm();
      appState.view = "ask";
      render();
      break;

    case "set-home-tab": {
      const tab = target.getAttribute("data-tab");
      appState.activeHomeTab = tab;
      render();
      break;
    }

    case "set-tag": {
      const tag = target.getAttribute("data-tag");
      appState.activeTag = appState.activeTag === tag ? null : (tag || null);
      renderHomeInPlace();
      break;
    }

    // Sub-Menu Topik Koding di Sidebar Kiri (#semua, #python, dll)
    case "sidebar-set-tag": {
      const tag = target.getAttribute("data-tag");
      if (!tag || tag === "semua") {
        appState.activeTag = null;
      } else {
        appState.activeTag = tag;
      }
      appState.adminContentFilter = "all";
      appState.activeHomeTab = "all";
      appState.view = "home";
      render();
      break;
    }

    // Filter Topik Populer dari Tampilan Depan (Mockup Landing)
    case "filter-landing-topic": {
      const tag = target.getAttribute("data-tag") || "Struktur Data";
      appState.landingActiveTag = tag;
      // In-place update di halaman depan tanpa berpindah view
      render();
      break;
    }

    // Tab Navigasi Admin Prodi
    case "set-admin-tab": {
      const tab = target.getAttribute("data-tab");
      appState.adminActiveTab = tab;
      appState.view = "home";
      render();
      break;
    }

    // Filter Monitoring Konten Pertanyaan Admin (Semua, Belum Dijawab, Menunggu Verifikasi, Solved)
    case "set-admin-content-filter": {
      const filter = target.getAttribute("data-filter");
      appState.adminContentFilter = filter;
      render();
      break;
    }

    // Otoritas Admin: Cabut Peran Tutor dengan Alasan Tertulis Wajib (Menggunakan Modal Kustom)
    case "admin-revoke-role": {
      const uid = target.getAttribute("data-uid");
      const u = appState.users.find(usr => usr.id === uid);
      if (u) {
        openModal({
          type: "admin-revoke-tutor",
          user: u
        });
      }
      break;
    }

    case "submit-admin-revoke-tutor": {
      const modal = appState.activeModal;
      if (!modal || !modal.user) break;
      const reason = document.getElementById("modal-revoke-reason").value.trim();
      if (!reason) {
        tampilkanError("Alasan pencabutan status tutor wajib diisi!");
        break;
      }
      if (!(await kirimKeDb(() => db.rpc("admin_ubah_peran", { p_user: modal.user.id, p_role: "penanya", p_alasan: reason })))) break;
      appState.notification = `Status Tutor <strong>${escapeHtml(modal.user.name)}</strong> telah dicabut. Alasan tercatat di Audit Trail.`;
      closeModal();
      break;
    }

    // Otoritas Admin: Ubah / Beri Peran Pengguna dengan Alasan Wajib (Menggunakan Modal Kustom)
    case "admin-assign-role": {
      const uid = target.getAttribute("data-uid");
      const u = appState.users.find(usr => usr.id === uid);
      if (u) {
        openModal({
          type: "admin-change-role",
          user: u
        });
      }
      break;
    }

    case "submit-admin-change-role": {
      const modal = appState.activeModal;
      if (!modal || !modal.user) break;
      const role = document.getElementById("modal-role-select").value;
      const reason = document.getElementById("modal-role-reason").value.trim();
      if (!reason) {
        tampilkanError("Alasan perubahan peran wajib diisi!");
        break;
      }
      if (!(await kirimKeDb(() => db.rpc("admin_ubah_peran", { p_user: modal.user.id, p_role: role, p_alasan: reason })))) break;
      appState.notification = `Peran <strong>${escapeHtml(modal.user.name)}</strong> berhasil diubah menjadi <strong>${escapeHtml(ROLE_LABELS[role])}</strong>.`;
      closeModal();
      break;
    }

    // Otoritas Admin: Verifikasi & Persetujuan Calon Peer Tutor
    case "admin-approve-tutor": {
      const u = appState.users.find(usr => usr.id === target.getAttribute("data-uid"));
      if (!u) break;
      if (!(await kirimKeDb(() => db.rpc("admin_ubah_peran", { p_user: u.id, p_role: "tutor", p_alasan: "Pendaftaran tutor disetujui" })))) break;
      appState.notification = `Akun Peer Tutor <strong>${escapeHtml(u.name)}</strong> telah disetujui dan aktif.`;
      render();
      break;
    }

    case "admin-reject-tutor": {
      const u = appState.users.find(usr => usr.id === target.getAttribute("data-uid"));
      if (!u) break;
      if (!(await kirimKeDb(() => db.rpc("admin_ubah_peran", { p_user: u.id, p_role: "penanya", p_alasan: "Pendaftaran tutor ditolak" })))) break;
      appState.notification = `Pendaftaran tutor <strong>${escapeHtml(u.name)}</strong> ditolak. Akunnya tetap bisa dipakai sebagai Mahasiswa Penanya.`;
      render();
      break;
    }

    // Otoritas Admin: Hapus Akun dengan Alasan Wajib (Menggunakan Modal Kustom)
    case "admin-delete-user": {
      const uid = target.getAttribute("data-uid");
      const u = appState.users.find(usr => usr.id === uid);
      if (u) {
        if (u.role === "admin") {
          openAlertModal("Proteksi Akun", "Akun Admin Program Studi utama dilindungi dan tidak dapat dihapus!", "slash");
          break;
        }
        openModal({
          type: "admin-delete-user",
          user: u
        });
      }
      break;
    }

    case "submit-admin-delete-user": {
      const modal = appState.activeModal;
      if (!modal || !modal.user) break;
      const reason = document.getElementById("modal-delete-user-reason").value.trim();
      if (!reason) {
        tampilkanError("Alasan penghapusan akun wajib diisi!");
        break;
      }
      if (!(await kirimKeDb(() => db.rpc("admin_hapus_akun", { p_user: modal.user.id, p_alasan: reason })))) break;
      appState.notification = `Akun <strong>${escapeHtml(modal.user.name)}</strong> telah dihapus dari sistem.`;
      closeModal();
      break;
    }

    // Otoritas Admin: Moderasi Hapus Pertanyaan Forum dengan Alasan Wajib (Menggunakan Modal Kustom)
    case "admin-delete-question": {
      const qid = target.getAttribute("data-qid");
      const q = appState.questions.find(item => item.id === qid);
      if (q) {
        openModal({
          type: "admin-delete-question",
          qid: qid,
          questionTitle: q.title,
          author: q.author
        });
      }
      break;
    }

    case "submit-admin-delete-question": {
      const modal = appState.activeModal;
      if (!modal) break;
      const reason = document.getElementById("modal-delete-question-reason").value.trim();
      if (!reason) {
        tampilkanError("Alasan moderasi penghapusan pertanyaan wajib diisi!");
        break;
      }
      if (!(await kirimKeDb(() => db.rpc("admin_hapus_pertanyaan", { p_question: modal.qid, p_alasan: reason })))) break;
      appState.notification = "Pertanyaan telah dihapus. Alasan tercatat di Audit Trail.";
      closeModal();
      break;
    }

    case "open-question": {
      const qid = target.getAttribute("data-id");
      const q = appState.questions.find(item => item.id === qid);
      if (!q) break;
      appState.activeId = qid;
      appState.view = "detail";
      q.views += 1;
      resetAnswerForm();
      render();
      await db.rpc("tambah_view", { p_question: qid });
      break;
    }

    case "rate-answer":
    case "upvote-answer": {
      if (!appState.isLoggedIn) {
        openModal({
          type: "auth-required",
          actionText: "memberi rating bintang pada solusi jawaban peer tutor"
        });
        break;
      }
      const qId = target.getAttribute("data-qid");
      const aId = target.getAttribute("data-aid");
      const q = appState.questions.find(item => item.id === qId);
      if (!q) break;

      const currentUser = getCurrentUser();
      q.ratings = q.ratings || [];

      // Validasi 1: Mahasiswa hanya bisa rating 1 kali per soal
      const alreadyRated = q.ratings.find(r => r.userId === currentUser.id);
      if (alreadyRated) {
        openAlertModal("Aturan Penilaian", `Anda sudah memberikan penilaian 1 kali pada soal ini (⭐ ${alreadyRated.stars}/5 untuk jawaban tutor).<br/><br/>Anda tidak dapat memberikan rating ganda pada soal yang sama.`, "alertTriangle");
        break;
      }

      // Validasi 2: Tidak boleh menilai jawaban sendiri
      const a = q.answers.find(ans => ans.id === aId);
      if (!a) break;
      if (a.authorId === currentUser.id) {
        openAlertModal("Aturan Penilaian", "Anda tidak dapat memberikan rating pada solusi Anda sendiri.", "alertTriangle");
        break;
      }

      openModal({
        type: "rate-answer",
        qid: qId,
        aid: aId,
        questionTitle: q.title,
        tutorName: a.author,
        selectedStars: 5
      });
      break;
    }

    case "submit-rate-answer": {
      const modal = appState.activeModal;
      if (!modal) break;
      const reason = document.getElementById("modal-rating-reason").value.trim();
      const stars = modal.selectedStars || 5;
      if (!reason) {
        tampilkanError("Alasan rating wajib diisi agar tutor mendapat umpan balik!");
        break;
      }
      if (!(await kirimKeDb(() => db.from("ratings").insert({ question_id: modal.qid, answer_id: modal.aid, stars, reason })))) break;
      appState.notification = `Terima kasih! Rating <strong>⭐ ${stars}/5</strong> untuk <strong>${escapeHtml(modal.tutorName)}</strong> berhasil disimpan.`;
      closeModal();
      break;
    }

    case "dosen-verify": {
      const qId = target.getAttribute("data-qid");
      const aId = target.getAttribute("data-aid");
      const q = appState.questions.find(item => item.id === qId);
      if (q) {
        const a = q.answers.find(ans => ans.id === aId);
        if (a) {
          openModal({
            type: "verify-postnote",
            qid: qId,
            aid: aId,
            questionTitle: q.title,
            existingNote: a.postNote || "",
            isEditing: false
          });
        }
      }
      break;
    }

    case "submit-verify-postnote": {
      const modal = appState.activeModal;
      if (!modal) break;
      const note = document.getElementById("modal-postnote-text").value.trim();
      if (!(await kirimKeDb(() => db.rpc("verifikasi_jawaban", { p_answer: modal.aid, p_note: note })))) break;
      appState.notification = "Jawaban berhasil disahkan dan berstatus <strong>Terverifikasi</strong>!";
      closeModal();
      break;
    }

    case "dosen-request-revision": {
      const qId = target.getAttribute("data-qid");
      const aId = target.getAttribute("data-aid");
      const q = appState.questions.find(item => item.id === qId);
      if (q) {
        const a = q.answers.find(ans => ans.id === aId);
        if (a) {
          openModal({
            type: "verify-reject",
            qid: qId,
            aid: aId,
            questionTitle: q.title,
            existingNote: a.revisionNote || ""
          });
        }
      }
      break;
    }

    case "submit-verify-reject": {
      const modal = appState.activeModal;
      if (!modal) break;
      const note = document.getElementById("modal-revision-note").value.trim();
      if (!note) {
        tampilkanError("Catatan koreksi dan panduan perbaikan wajib diisi!");
        break;
      }
      if (!(await kirimKeDb(() => db.rpc("minta_revisi", { p_answer: modal.aid, p_note: note })))) break;
      appState.notification = "Permintaan revisi berhasil dikirim ke penjawab!";
      closeModal();
      break;
    }

    case "dosen-add-postnote": {
      const qId = target.getAttribute("data-qid");
      const aId = target.getAttribute("data-aid");
      const q = appState.questions.find(item => item.id === qId);
      if (q) {
        const a = q.answers.find(ans => ans.id === aId);
        if (a) {
          openModal({
            type: "verify-postnote",
            qid: qId,
            aid: aId,
            questionTitle: q.title,
            existingNote: a.postNote || "",
            isEditing: true
          });
        }
      }
      break;
    }

    case "tutor-open-revision": {
      const qId = target.getAttribute("data-qid");
      const aId = target.getAttribute("data-aid");
      const q = appState.questions.find(item => item.id === qId);
      if (q) {
        const a = q.answers.find(ans => ans.id === aId);
        if (a) {
          openModal({
            type: "tutor-submit-revision",
            qid: qId,
            aid: aId,
            questionTitle: q.title,
            revisionNote: a.revisionNote || "Mohon perbaiki solusi kode sesuai arahan verifikator.",
            currentBody: a.body,
            currentCode: a.code || ""
          });
        }
      }
      break;
    }

    case "submit-tutor-revision": {
      const modal = appState.activeModal;
      if (!modal) break;
      const body = document.getElementById("modal-revised-body").value.trim();
      const code = document.getElementById("modal-revised-code").value;
      if (!body) {
        tampilkanError("Jawaban perbaikan tidak boleh kosong!");
        break;
      }
      if (!(await kirimKeDb(() => db.rpc("kirim_revisi", { p_answer: modal.aid, p_body: body, p_code: code })))) break;
      appState.notification = "Jawaban revisi berhasil dikirim! Status kembali <strong>Pending</strong> untuk ditinjau dosen.";
      closeModal();
      break;
    }

    // Navigasi & Pratinjau Riwayat Versi Solusi
    case "open-revision-history": {
      const qId = target.getAttribute("data-qid");
      const aId = target.getAttribute("data-aid");
      openModal({
        type: "revision-history",
        qid: qId,
        aid: aId
      });
      break;
    }

    case "accept-answer": {
      openConfirmModal(
        "Sahkan Jawaban Ini?",
        "Jawaban akan ditandai sah dan pertanyaan berstatus <strong>Selesai</strong>. Penanya tetap bisa bertanya lagi di thread ini.",
        "submit-accept-answer",
        "Ya, Sahkan & Selesaikan",
        "btn-primary",
        "checkCircle"
      );
      appState.activeModal.targetAid = target.getAttribute("data-aid");
      break;
    }

    case "submit-accept-answer": {
      const modal = appState.activeModal;
      if (!modal || !modal.targetAid) break;
      if (!(await kirimKeDb(() => db.rpc("terima_solusi", { p_answer: modal.targetAid })))) break;
      appState.notification = "Jawaban disahkan dan pertanyaan berstatus <strong>Selesai</strong>!";
      closeModal();
      break;
    }

    case "open-traktir": {
      const aid = target.getAttribute("data-aid");
      const jawaban = appState.questions.flatMap(q => q.answers).find(a => a.id === aid);
      if (jawaban) openModal({ type: "traktir", aid, tutorName: jawaban.author, isAccepted: jawaban.isAccepted });
      break;
    }

    case "pilih-nominal":
      document.getElementById("modal-traktir-nominal").value = target.getAttribute("data-nominal");
      break;

    case "submit-traktir": {
      const modal = appState.activeModal;
      if (!modal || !modal.aid) break;
      const nominal = Number(document.getElementById("modal-traktir-nominal").value.replace(/[^0-9]/g, ""));
      const pesan = document.getElementById("modal-traktir-pesan").value.trim();
      if (nominal < 1000 || nominal > 1000000) {
        tampilkanError("Nominal traktiran harus antara Rp1.000 dan Rp1.000.000.");
        break;
      }
      if (!(await kirimKeDb(() => db.rpc("traktir_tutor", { p_answer: modal.aid, p_nominal: nominal, p_pesan: pesan })))) break;
      appState.notification = `Traktiran <strong>${formatRupiah(nominal)}</strong> (simulasi) untuk <strong>${escapeHtml(modal.tutorName)}</strong> terkirim. Terima kasih!`;
      closeModal();
      break;
    }

    case "show-code-field":
      appState.showCodeField = true;
      render();
      restoreFocus("answer-code-input");
      break;

    case "hide-code-field":
      appState.showCodeField = false;
      appState.answerCode = "";
      render();
      break;

    case "submit-answer": {
      if (!appState.isLoggedIn || !appState.answerBody.trim()) break;
      const jawabanBaru = {
        question_id: appState.activeId,
        body: appState.answerBody.trim(),
        code: appState.showCodeField ? appState.answerCode : "",
        code_lang: appState.answerLang,
      };
      const pertanyaan = appState.questions.find(q => q.id === appState.activeId);
      const tabel = pertanyaan && pertanyaan.authorId === appState.currentUserId ? "question_followups" : "answers";
      if (!(await kirimKeDb(() => db.from(tabel).insert(jawabanBaru)))) break;
      resetAnswerForm();
      render();
      break;
    }

    case "submit-question": {
      const formData = appState.ask;
      // Tidak perlu sanitasiInputTeks: Supabase aman dari SQL injection dan
      // escapeHtml() sudah mencegah XSS saat ditampilkan, jadi tanda kutip tetap utuh.
      const daftarTag = [...new Set(formData.tags.split(",").map(t => t.trim().replace(/^#+/, "").toLowerCase()).filter(Boolean))];
      try {
        validasiFormPertanyaan(formData.title, formData.body, daftarTag);
      } catch (errorValidasi) {
        tampilkanError(errorValidasi.message);
        break;
      }
      const hasil = await kirimKeDb(() => db.from("questions").insert({
        title: formData.title.trim(),
        body: formData.body.trim(),
        tags: daftarTag,
        code: formData.code,
        code_lang: formData.lang,
      }).select("id").single());
      if (!hasil) break;
      appState.activeId = hasil.id;
      appState.view = "detail";
      resetAnswerForm();
      resetAskForm();
      render();
      break;
    }

  }
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape" && appState.activeModal) {
    closeModal();
  }
  if (e.key === "Enter" && ["login-email", "login-password"].includes(e.target.id)) {
    document.querySelector('[data-action="submit-login"]').click();
  }
});

mulaiAplikasi();
