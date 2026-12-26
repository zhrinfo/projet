// Messages, rendez-vous et réponse automatique du site de Bassma Chaabi.
// Aucun framework : handle(request, env) reçoit une requête /api/... et renvoie une Response.
//
// env.DB             base D1 (voir schema.sql)
// env.OWNER_EMAIL    adresse du compte ChatGPT de Bassma : seule autorisée à ouvrir /gestion.html
// env.MAIL_FROM      adresse d'envoi validée chez Brevo (facultatif)
// env.BREVO_API_KEY  clé Brevo, en secret (facultatif : sans elle, aucun e-mail n'est envoyé)

export const TZ = 'Africa/Casablanca'
const OPEN = 9 * 60, CLOSE = 18 * 60, STEP = 30   // lundi-vendredi, 9 h - 18 h, 30 minutes
const LEAD_HOURS = 24, HORIZON_DAYS = 21
const MAX_PER_EMAIL_DAY = 3, MAX_PER_HOUR = 40

const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }
})
const fail = (code, status = 400) => json({ error: code }, status)
const pad = n => String(n).padStart(2, '0')

/** Heure du Maroc, au format « 2026-12-28 09:00 ».
 *  Le Maroc est à GMT toute l'année depuis le 20 septembre 2026 : l'heure est calculée ici, sans dépendre
 *  des tables de fuseaux de l'hébergeur, qui peuvent être en retard. Si la règle change, modifier OFFSET. */
const OFFSET = 0
export const localStamp = date => new Date(date.getTime() + OFFSET * 3600e3).toISOString().slice(0, 16).replace('T', ' ')

/** Instant réel d'un créneau. */
export const slotToUtc = slot => new Date(Date.parse(slot.replace(' ', 'T') + ':00Z') - OFFSET * 3600e3)
/** Tous les créneaux ouverts, avant de retirer ceux qui sont pris. */
export function openSlots(now) {
  const earliest = localStamp(new Date(now.getTime() + LEAD_HOURS * 3600e3))
  const [y, m, d] = localStamp(now).slice(0, 10).split('-').map(Number)
  const days = []
  for (let i = 0; i <= HORIZON_DAYS; i++) {
    const day = new Date(Date.UTC(y, m - 1, d + i)), week = day.getUTCDay()
    if (week === 0 || week === 6) continue
    const date = day.toISOString().slice(0, 10), slots = []
    for (let k = OPEN; k + STEP <= CLOSE; k += STEP) {
      const time = `${pad(Math.floor(k / 60))}:${pad(k % 60)}`
      if (`${date} ${time}` >= earliest) slots.push(time)
    }
    if (slots.length) days.push({ date, slots })
  }
  return days
}

async function freeSlots(env, now) {
  const { results } = await env.DB.prepare(
    "SELECT slot FROM rdv WHERE status IN ('demande','confirme','bloque') AND slot >= ?"
  ).bind(localStamp(now)).all()
  const taken = new Set(results.map(r => r.slot))
  return openSlots(now)
    .map(d => ({ date: d.date, slots: d.slots.filter(s => !taken.has(`${d.date} ${s}`)) }))
    .filter(d => d.slots.length)
}

const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, max)
const oneLine = (v, max) => clean(v, max).replace(/\s+/g, ' ')
const isEmail = v => v.length <= 160 && /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]{2,}$/.test(v)

async function readBody(request) {
  const text = await request.text()
  if (text.length > 12000) return null
  try { const b = JSON.parse(text); return b && typeof b === 'object' ? b : null } catch { return null }
}

/** Même site uniquement : bloque les formulaires postés depuis une autre page. */
function sameOrigin(request) {
  const origin = request.headers.get('origin')
  if (!origin) return false
  try { return new URL(origin).host === new URL(request.url).host } catch { return false }
}

async function tooMany(env, email, now) {
  const day = new Date(now.getTime() - 24 * 3600e3).toISOString(), hour = new Date(now.getTime() - 3600e3).toISOString()
  const a = await env.DB.prepare(
    'SELECT (SELECT COUNT(*) FROM messages WHERE email = ? AND created_at > ?) + (SELECT COUNT(*) FROM rdv WHERE email = ? AND created_at > ?) AS n'
  ).bind(email, day, email, day).first()
  const b = await env.DB.prepare(
    'SELECT (SELECT COUNT(*) FROM messages WHERE created_at > ?) + (SELECT COUNT(*) FROM rdv WHERE created_at > ?) AS n'
  ).bind(hour, hour).first()
  return a.n >= MAX_PER_EMAIL_DAY || b.n >= MAX_PER_HOUR
}

/* ---------- E-mails ---------- */
const mailReady = env => Boolean(env.BREVO_API_KEY && env.MAIL_FROM)
async function sendMail(env, to, subject, text, replyTo) {
  if (!mailReady(env)) return false
  try {
    const r = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST', signal: AbortSignal.timeout(6000),
      headers: { 'api-key': env.BREVO_API_KEY, 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({
        sender: { name: 'Bassma Chaabi', email: env.MAIL_FROM }, to: [{ email: to }],
        replyTo: { email: replyTo || env.MAIL_FROM }, subject, textContent: text
      })
    })
    return r.ok
  } catch { return false }
}
const nice = (slot, en) => {
  const [d, h] = slot.split(' ')
  const day = new Intl.DateTimeFormat(en ? 'en-GB' : 'fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(d + 'T00:00:00Z'))
  return en ? `${day} at ${h} (Morocco time)` : `${day} à ${h.replace(':', ' h ')} (heure du Maroc)`
}
const modeName = (m, en) => m === 'visio' ? (en ? 'video call' : 'visioconférence') : (en ? 'phone call' : 'appel téléphonique')
const sign = en => en
  ? '\n\nBassma Chaabi\nArchitect, BIM & AI\n\nThis is an automatic reply. You can answer this e-mail directly.'
  : '\n\nBassma Chaabi\nArchitecte, BIM & IA\n\nCeci est une réponse automatique. Vous pouvez répondre directement à cet e-mail.'

export const mails = {
  message: (x, en) => en
    ? ['Your message has arrived', `Hello ${x.name},\n\nThank you for writing. I have received your message and will reply personally as soon as I can.${sign(en)}`]
    : ['Votre message est bien arrivé', `Bonjour ${x.name},\n\nMerci pour votre message. Je l’ai bien reçu et je vous répondrai personnellement dès que possible.${sign(en)}`],
  demande: (x, en) => en
    ? ['Your appointment request', `Hello ${x.name},\n\nI have received your request for a ${modeName(x.mode, en)} on ${nice(x.slot, en)}. The slot is held for you. I will send you a confirmation.${sign(en)}`]
    : ['Votre demande de rendez-vous', `Bonjour ${x.name},\n\nJ’ai bien reçu votre demande de rendez-vous : ${modeName(x.mode, en)}, ${nice(x.slot, en)}. Le créneau vous est réservé. Je vous enverrai une confirmation.${sign(en)}`],
  confirme: (x, en) => en
    ? ['Your appointment is confirmed', `Hello ${x.name},\n\nYour ${modeName(x.mode, en)} is confirmed for ${nice(x.slot, en)}.${x.note ? '\n\n' + x.note : ''}\n\nSee you soon,${sign(en)}`]
    : ['Votre rendez-vous est confirmé', `Bonjour ${x.name},\n\nVotre rendez-vous est confirmé : ${modeName(x.mode, en)}, ${nice(x.slot, en)}.${x.note ? '\n\n' + x.note : ''}\n\nÀ bientôt,${sign(en)}`],
  refuse: (x, en) => en
    ? ['About your appointment request', `Hello ${x.name},\n\nI am not available on ${nice(x.slot, en)}. Please choose another slot on my website, or reply to this e-mail.${x.note ? '\n\n' + x.note : ''}${sign(en)}`]
    : ['À propos de votre demande de rendez-vous', `Bonjour ${x.name},\n\nJe ne suis pas disponible ${nice(x.slot, en)}. Vous pouvez choisir un autre créneau sur mon site ou répondre à cet e-mail.${x.note ? '\n\n' + x.note : ''}${sign(en)}`]
}

/* ---------- Visiteurs ---------- */
async function postMessage(request, env, now) {
  const b = await readBody(request)
  if (!b) return fail('format')
  if (clean(b.website, 50)) return json({ ok: true, mail: false })          // piège à robots
  const x = { name: oneLine(b.name, 80), email: oneLine(b.email, 160).toLowerCase(), subject: oneLine(b.subject, 120), body: clean(b.message, 4000), lang: b.lang === 'en' ? 'en' : 'fr' }
  if (!x.name) return fail('name')
  if (!isEmail(x.email)) return fail('email')
  if (x.body.length < 10) return fail('message')
  if (b.consent !== true) return fail('consent')
  if (await tooMany(env, x.email, now)) return fail('limit', 429)
  await env.DB.prepare('INSERT INTO messages (created_at, name, email, subject, body, lang) VALUES (?, ?, ?, ?, ?, ?)')
    .bind(now.toISOString(), x.name, x.email, x.subject, x.body, x.lang).run()
  const [visitor] = await Promise.all([
    sendMail(env, x.email, ...mails.message(x, x.lang === 'en')),
    mailReady(env) && sendMail(env, env.MAIL_FROM, `Site : message de ${x.name}`, `${x.name} <${x.email}>\nObjet : ${x.subject || '-'}\n\n${x.body}`, x.email)
  ])
  return json({ ok: true, mail: visitor }, 201)
}

async function postRdv(request, env, now) {
  const b = await readBody(request)
  if (!b) return fail('format')
  if (clean(b.website, 50)) return json({ ok: true, mail: false })
  const x = { name: oneLine(b.name, 80), email: oneLine(b.email, 160).toLowerCase(), phone: oneLine(b.phone, 30), mode: b.mode === 'telephone' ? 'telephone' : 'visio', topic: clean(b.topic, 1000), slot: oneLine(b.slot, 16), lang: b.lang === 'en' ? 'en' : 'fr' }
  if (!x.name) return fail('name')
  if (!isEmail(x.email)) return fail('email')
  if (x.phone && !/^[+\d][\d\s().-]{5,}$/.test(x.phone)) return fail('phone')
  if (x.mode === 'telephone' && !x.phone) return fail('phone')
  if (b.consent !== true) return fail('consent')
  if (!openSlots(now).some(d => d.slots.some(s => `${d.date} ${s}` === x.slot))) return fail('slot')
  if (await tooMany(env, x.email, now)) return fail('limit', 429)
  try {
    await env.DB.prepare('INSERT INTO rdv (created_at, slot, name, email, phone, mode, topic, lang) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
      .bind(now.toISOString(), x.slot, x.name, x.email, x.phone, x.mode, x.topic, x.lang).run()
  } catch (e) {
    if (/unique/i.test(String(e?.message) + String(e?.cause?.message ?? ''))) return fail('taken', 409)   // deux visiteurs au même moment
    throw e
  }
  const [visitor] = await Promise.all([
    sendMail(env, x.email, ...mails.demande(x, x.lang === 'en')),
    mailReady(env) && sendMail(env, env.MAIL_FROM, `Site : rendez-vous demandé par ${x.name}`, `${nice(x.slot, false)}\n${modeName(x.mode, false)}\n${x.name} <${x.email}> ${x.phone}\n\n${x.topic}`, x.email)
  ])
  return json({ ok: true, mail: visitor, slot: x.slot, start: slotToUtc(x.slot).toISOString() }, 201)
}

/* ---------- Espace privé ---------- */
/** L'en-tête d'identité est posé par l'hébergement ChatGPT Sites ; un visiteur ne peut pas l'écrire. */
function isOwner(request, env) {
  const who = (request.headers.get('oai-authenticated-user-email') || '').trim().toLowerCase()
  const owner = (env.OWNER_EMAIL || '').trim().toLowerCase()
  return Boolean(owner) && who === owner
}
async function admin(request, env, now) {
  if (!isOwner(request, env)) return fail('auth', 401)
  if (request.method === 'GET') {
    const m = await env.DB.prepare('SELECT * FROM messages ORDER BY id DESC LIMIT 200').all()
    const r = await env.DB.prepare('SELECT * FROM rdv WHERE slot >= ? ORDER BY slot LIMIT 300').bind(localStamp(new Date(now.getTime() - 30 * 86400e3))).all()
    return json({ messages: m.results, rdv: r.results, free: await freeSlots(env, now), mail: mailReady(env), now: localStamp(now) })
  }
  if (request.method !== 'POST') return fail('method', 405)
  if (!sameOrigin(request)) return fail('origin', 403)
  const b = await readBody(request), id = Number(b?.id)
  if (!b) return fail('format')
  if (b.action === 'lu' || b.action === 'nouveau') {
    await env.DB.prepare('UPDATE messages SET status = ? WHERE id = ?').bind(b.action, id).run()
    return json({ ok: true })
  }
  if (b.action === 'bloquer') {
    const slot = oneLine(b.slot, 16)
    if (!openSlots(now).some(d => d.slots.some(s => `${d.date} ${s}` === slot))) return fail('slot')
    try {
      await env.DB.prepare("INSERT INTO rdv (created_at, slot, name, email, phone, mode, topic, lang, status) VALUES (?, ?, 'Indisponible', '', '', 'visio', '', 'fr', 'bloque')").bind(now.toISOString(), slot).run()
    } catch { return fail('taken', 409) }
    return json({ ok: true })
  }
  if (b.action === 'liberer') {
    await env.DB.prepare("DELETE FROM rdv WHERE id = ? AND status = 'bloque'").bind(id).run()
    return json({ ok: true })
  }
  if (b.action === 'confirme' || b.action === 'refuse') {
    const x = await env.DB.prepare("SELECT * FROM rdv WHERE id = ? AND status IN ('demande','confirme')").bind(id).first()
    if (!x) return fail('unknown', 404)
    x.note = clean(b.note, 800)
    await env.DB.prepare('UPDATE rdv SET status = ?, note = ? WHERE id = ?').bind(b.action, x.note, id).run()
    return json({ ok: true, mail: await sendMail(env, x.email, ...mails[b.action](x, x.lang === 'en')) })
  }
  return fail('action')
}

export async function handle(request, env, now = new Date()) {
  const path = new URL(request.url).pathname.replace(/\/+$/, ''), method = request.method
  try {
    if (!env.DB) return fail('storage', 503)
    if (path === '/api/slots' && method === 'GET') return json({ tz: TZ, days: await freeSlots(env, now) })
    if (path === '/api/message' && method === 'POST') return sameOrigin(request) ? await postMessage(request, env, now) : fail('origin', 403)
    if (path === '/api/rdv' && method === 'POST') return sameOrigin(request) ? await postRdv(request, env, now) : fail('origin', 403)
    if (path === '/api/admin') return await admin(request, env, now)
    return fail('not_found', 404)
  } catch (e) {
    console.error('contact', e?.message)
    return fail('server', 500)
  }
}
