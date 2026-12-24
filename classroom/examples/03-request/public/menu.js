// 주소에서 가게 번호 · 테이블 번호 · 언어를 읽는다
const storeId = location.pathname.split('/')[2]
const query = new URLSearchParams(location.search)
const table = query.get('table')
const lang = query.get('lang') === 'en' ? 'en' : 'ko'

async function getJson(path) {
  const res = await fetch(path)
  if (!res.ok) throw new Error(`${res.status} ${path}`)
  return res.json()
}

async function showMenu() {
  if (table) document.querySelector('#table').textContent = lang === 'en' ? `Table ${table}` : `${table}번 테이블`
  try {
    const [store, menus] = await Promise.all([
      getJson(`/api/stores/${storeId}`),
      getJson(`/api/stores/${storeId}/menus`),
    ])
    document.querySelector('#store').textContent = store.name[lang]
    document.querySelector('#menu').innerHTML = menus.map((menu) => `
      <li${menu.soldOut ? ' class="sold-out"' : ''}>
        <span>${menu.name[lang]}</span>
        <span>${lang === 'en' ? '₩' : ''}${menu.price.toLocaleString('ko-KR')}${lang === 'en' ? '' : '원'}</span>
      </li>`).join('')
  } catch {
    document.querySelector('#menu').innerHTML = lang === 'en' ? '<li>Store not found</li>' : '<li>가게를 찾지 못했습니다</li>'
  }
}

showMenu()
