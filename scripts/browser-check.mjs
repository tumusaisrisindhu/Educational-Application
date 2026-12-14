// Optional smoke test. Build first. Uses an isolated preview and Chrome profile.
import { spawn } from 'node:child_process'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { preview } from 'vite'

const previewServer = process.env.LEARNHUB_URL
  ? null
  : await preview({ preview: { host: '127.0.0.1', port: 0 } })
const origin =
  process.env.LEARNHUB_URL ||
  'http://127.0.0.1:' + previewServer.httpServer.address().port
const profile = await mkdtemp(join(tmpdir(), 'learnhub-check-'))
const chrome = spawn(
  process.env.CHROME_PATH ||
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
  [
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    '--disable-background-networking',
    '--remote-debugging-pipe',
    '--user-data-dir=' + profile,
    'about:blank',
  ],
  { windowsHide: true, stdio: ['ignore', 'ignore', 'ignore', 'pipe', 'pipe'] },
)
const pending = new Map()
const errors = []
// CONCEPT: Variable Declaration
// Use let for the incrementing message ID that pairs a command with its browser reply.
let serial = 0,
  buffer = '',
  sessionId
let requestMode = ''
chrome.stdio[4].on('data', (chunk) => {
  buffer += chunk.toString()
  let end
  while ((end = buffer.indexOf('\0')) >= 0) {
    const message = JSON.parse(buffer.slice(0, end))
    buffer = buffer.slice(end + 1)
    const waiter = pending.get(message.id)
    if (waiter) {
      pending.delete(message.id)
      if (message.error) waiter.reject(new Error(message.error.message))
      else waiter.resolve(message.result)
    }
    if (message.method === 'Runtime.exceptionThrown')
      errors.push(message.params.exceptionDetails.text)
    if (
      message.method === 'Runtime.consoleAPICalled' &&
      message.params.type === 'error'
    )
      errors.push(message.params.args.map((a) => a.value).join(' '))
    if (message.method === 'Fetch.requestPaused') {
      const requestId = message.params.requestId
      if (requestMode === 'fail') {
        send('Fetch.fulfillRequest', { requestId, responseCode: 503, body: '' })
      } else setTimeout(() => send('Fetch.continueRequest', { requestId }), 350)
    }
  }
})
function send(method, params = {}, session = sessionId) {
  const id = ++serial
  // CONCEPT: Promise
  // Keep the browser command pending until its matching reply arrives or the timeout rejects it.
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject })
    chrome.stdio[3].write(
      JSON.stringify({ id, method, params, sessionId: session }) + '\0',
    )
    setTimeout(() => {
      if (pending.delete(id)) reject(new Error(method + ' timed out'))
    }, 15000).unref()
  })
}
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
async function inspect(expression) {
  const result = await send('Runtime.evaluate', {
    expression,
    returnByValue: true,
    awaitPromise: true,
  })
  if (result.exceptionDetails)
    throw new Error(
      result.exceptionDetails.exception?.description || expression,
    )
  return result.result.value
}
// CONCEPT: Async Function
// Poll a rendered browser condition before allowing the next interaction to run.
async function wait(expression) {
  for (let i = 0; i < 100; i++) {
    try {
      if (await inspect(expression)) return
    } catch {
      /* navigation replaces the document */
    }
    await delay(70)
  }
  throw new Error(
    'Timed out: ' +
      expression +
      '\n' +
      (await inspect('document.body.innerText')),
  )
}
const quote = JSON.stringify
const has = (text) => 'document.body.innerText.includes(' + quote(text) + ')'
async function go(path, text) {
  await send('Page.navigate', { url: origin + path })
  await wait(
    'location.pathname === ' +
      quote(path.split('?')[0]) +
      ' || document.readyState === "complete"',
  )
  if (text) await wait(has(text))
}
async function click(label) {
  const expr =
    'Array.from(document.querySelectorAll("button,a,summary")).find(e=>(e.textContent.trim().toLowerCase()===' +
    quote(label.toLowerCase()) +
    ' || e.getAttribute("aria-label")===' +
    quote(label) +
    ') && e.getClientRects().length)'
  await wait('Boolean(' + expr + ')')
  await inspect(expr + '.click()')
}
async function fill(label, value) {
  const js =
    '(() => {const field=Array.from(document.querySelectorAll("label")).find(l=>l.textContent.trim()===' +
    quote(label) +
    ').querySelector("input"); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value").set.call(field,' +
    quote(value) +
    '); field.dispatchEvent(new Event("input",{bubbles:true}))})()'
  await inspect(js)
}
async function login(name, password, remember = false) {
  await wait(has('Welcome back'))
  await fill('Username or email', name)
  await fill('Password', password)
  if (remember)
    await inspect('document.querySelector("input[type=checkbox]").click()')
  await inspect('document.querySelector("form").requestSubmit()')
}
async function logout() {
  await click('Log out')
  await wait(has('Course catalogue'))
}
try {
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' })
  const attached = await send('Target.attachToTarget', {
    targetId,
    flatten: true,
  })
  sessionId = attached.sessionId
  await send('Runtime.enable')
  await send('Page.enable')
  await send('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 960,
    deviceScaleFactor: 1,
    mobile: false,
  })
  await send('Fetch.enable', {
    patterns: [{ urlPattern: '*/data/courses.json' }],
  })
  requestMode = 'fail'
  await go('/', 'Couldn’t load')
  requestMode = ''
  await click('Try again')
  await wait(has('Loading courses'))
  await wait(has('20 courses'))
  await send('Fetch.disable')
  assert.equal(
    await inspect('document.querySelectorAll(".course-card").length'),
    5,
  )
  // CONCEPT: Template Literals
  // Use a multiline JavaScript string to exercise the catalogue search field in Chrome.
  await inspect(`const search = document.querySelector('input[aria-label="Search courses"]');
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(search,'css');
    search.dispatchEvent(new Event('input',{bubbles:true}))`)
  await wait('document.querySelectorAll(".course-card").length===2')
  await click('Clear search')
  await wait(
    'document.activeElement.getAttribute("aria-label")==="Search courses"',
  )
  await inspect(
    `const picker = document.querySelector('.paging select'); picker.value='10'; picker.dispatchEvent(new Event('change',{bubbles:true}))`,
  )
  await wait('document.querySelectorAll(".course-card").length===10')
  for (const sort of ['title', 'title-desc', 'price', 'price-desc']) {
    await inspect(
      'document.querySelector(".result-head select").value=' +
        quote(sort) +
        ';document.querySelector(".result-head select").dispatchEvent(new Event("change",{bubbles:true}))',
    )
    await wait('location.search.includes(' + quote('sort=' + sort) + ')')
  }
  await click('Reset')
  await click('Next page')
  await wait('location.search.includes("page=2")')
  await inspect(
    'document.querySelector(".filter-option input[name=Category]").closest("fieldset").querySelectorAll("input")[1].click()',
  )
  await wait('document.querySelectorAll(".course-card").length===3')
  await click('Reset')
  await go('/?q=zzzz', 'No matching courses')
  await click('Reset filters')
  await go(
    '/?category=Programming&difficulty=Beginner&price=mid&sort=price-desc&size=20',
    'Python',
  )
  assert.deepEqual(
    await inspect(
      'Array.from(document.querySelectorAll(".course-card h3"),e=>e.textContent)',
    ),
    ['Java', 'Python', 'JavaScript'],
  )
  await go('/?size=20', 'C Programming')
  assert.equal(
    await inspect('document.querySelectorAll(".course-card").length'),
    20,
  )
  await click('Open HTML')
  await login('student2', 'wrong')
  await wait(has('incorrect'))
  await login('student2', 'Student@123')
  await wait(has('What you’ll learn'))
  assert.equal(
    await inspect('sessionStorage.getItem("learnhub_session")'),
    '"student2"',
  )
  await click('Add to cart')
  await wait(has('Go to cart'))
  await go('/?q=css', 'CSS')
  await click('Open CSS')
  await click('Add to cart')
  await click('Go to cart')
  await wait(has('₹698'))
  await click('Remove CSS')
  await wait(has('1 course'))
  await go('/courses/css', 'Add to cart')
  await click('Add to cart')
  await go('/cart', '₹698')
  await wait('!!document.querySelector(\'a[aria-label="Cart, 2 courses"]\')')
  await go('/admin', 'Access denied')
  assert.equal(
    await inspect('!!document.querySelector(\'nav a[href="/admin"]\')'),
    false,
  )
  await go('/courses/react/learn', 'Purchase this course')
  await go('/checkout', 'Confirm payment')
  await click('Confirm payment')
  await wait(has('Purchase successful'))
  const receipt = await inspect('location.pathname+location.search')
  await go(receipt, 'Purchase successful')
  await go('/my-orders', '₹698')
  assert.equal(await inspect('document.querySelectorAll(".receipt").length'), 1)
  await go('/cart', 'Your cart is empty')
  await go('/courses/html', 'Start learning')
  await click('Start learning')
  for (let i = 0; i < 3; i++) {
    await click('Mark as completed')
    if (i < 2) await click('Next lesson')
  }
  await go('/courses/html/learn', '100% complete')
  await go('/my-learning', 'Review course')
  await go('/?owned=yes', 'All courses')
  assert.equal(
    await inspect('document.querySelectorAll(".course-card").length'),
    2,
  )
  await logout()
  await go('/login', 'Welcome back')
  await login('admin', 'Admin@123', true)
  await wait('location.pathname==="/courses"')
  assert.equal(
    await inspect('localStorage.getItem("learnhub_session")'),
    '"admin"',
  )
  await go('/admin', 'Browser storage lab')
  await go('/cart', 'Your cart is empty')
  await go('/admin', 'Browser storage lab')
  await click('Set cookie')
  await wait('document.cookie.includes("learnhub_preference")')
  await click('Delete cookie')
  await go('/courses/html/learn', 'Purchase this course')
  await go('/my-orders', 'No orders yet')
  await go(receipt, 'No matching order')
  await go('/checkout', 'Your cart is empty')
  await logout()
  await go('/register', 'Create an account')
  await fill('Username', 'student1')
  await fill('Email', 'test@example.com')
  await fill('Password', 'Example123')
  await fill('Confirm password', 'Example123')
  await inspect('document.querySelector("input[type=checkbox]").click()')
  await inspect('document.querySelector("form").requestSubmit()')
  await wait(has('username is taken'))
  await fill('Username', 'tester')
  await fill('Email', 'admin@example.com')
  await inspect('document.querySelector("form").requestSubmit()')
  await wait(has('email is already'))
  await fill('Email', 'tester@example.com')
  await inspect('document.querySelector("form").requestSubmit()')
  await wait('location.pathname==="/courses"')
  await go('/profile', 'student account')
  await fill('Username', 'tester2')
  await click('Save changes')
  await go('/courses/react', 'Add to cart')
  await click('Add to cart')
  await logout()
  await go('/forgot-password', 'Find your demo account')
  await fill('Username or email', 'tester2')
  await click('Find account')
  await wait(has('Reset your demo password'))
  await fill('Password', 'Changed123')
  await fill('Confirm password', 'Changed123')
  await click('Show password')
  assert.equal(
    await inspect('document.querySelector(".password input").type'),
    'text',
  )
  await click('Update password')
  await login('tester2', 'Changed123')
  await wait('location.pathname==="/courses"')
  await go('/cart', 'React')
  await logout()
  await go('/login', 'Welcome back')
  await login('admin', 'Admin@123')
  await wait('location.pathname==="/courses"')
  await go('/cart', 'Your cart is empty')
  await go('/admin', 'Reset demo data')
  await click('Reset demo data')
  await click('Cancel')
  await click('Reset demo data')
  await click('Confirm')
  await wait(has('Course catalogue'))
  await wait(
    'JSON.parse(localStorage.learnhub_users).length===3 && JSON.parse(localStorage.learnhub_orders).length===1',
  )
  await go('/missing-page', '404')
  await send('Emulation.setDeviceMetricsOverride', {
    width: 390,
    height: 800,
    deviceScaleFactor: 1,
    mobile: true,
  })
  await go('/', 'Show filters')
  await click('Show filters')
  await wait('document.querySelector(".filters").getClientRects().length>0')
  await click('Toggle navigation')
  await wait('document.querySelector("nav").getClientRects().length>0')
  assert.equal(
    await inspect('document.documentElement.scrollWidth <= innerWidth'),
    true,
  )
  assert.deepEqual(errors, [])
  console.log(
    'Browser checks passed: catalogue retry, filters, paging, login, storage, cart, checkout, lessons, RBAC, registration, profile, reset, mobile, 404 and console.',
  )
// CONCEPT: finally
// Release the temporary browser and preview resources even when a journey assertion fails.
} finally {
  await previewServer?.close()
  const closed = once(chrome, 'close')
  chrome.kill()
  await closed
  await rm(profile, {
    recursive: true,
    force: true,
    maxRetries: 5,
    retryDelay: 200,
  })
}
