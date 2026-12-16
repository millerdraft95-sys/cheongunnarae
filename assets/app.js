/* =====================================================================
   청운나래 — 브랜드 쇼핑몰 (로컬 시안)
   상품 데이터 · 장바구니 · 주문서 공통 스크립트 (라이브러리 없음)
   상품 데이터는 assets/products.js (window.CW_PRODUCTS) 한 곳에만 있습니다.
   가격은 스마트스토어(smartstore.naver.com/cwherb) 현재 판매가 기준 (2026-12-14 확인)
   ===================================================================== */
(function () {
  'use strict';

  var SHIPPING_FEE = 3000;
  var FREE_FROM = 35000;

  /* 주문 접수 설정 — 무통장 입금(계좌이체) 전용, PG 없음.
     주문서는 무료 폼 전송 서비스 Web3Forms(250건/월 무료)를 거쳐 miller95@naver.com 으로 전송된다.
     access_key 는 공개용 키(이메일 별칭)로, 클라이언트 코드에 두는 것이 정상이다. */
  var ORDER = {
    endpoint: 'https://api.web3forms.com/submit',
    accessKey: '86c1fa0b-d835-4f6f-816e-3247fff6a448',
    bank: '기업은행',
    account: '235-082719-01-011',
    holder: '임종윤',
    phone: '010-8556-5061',
    storageKey: 'cheongunnarae_order'
  };

  /* 상품 데이터는 assets/products.js (window.CW_PRODUCTS) 한 곳에 있습니다.
     관리자 화면(admin.html)이 GitHub API로 그 파일을 고쳐 배포합니다. */
  var PRODUCTS = window.CW_PRODUCTS || [];

  var CATS = ["전체", "곡물차", "약재차", "쌍화차재료", "백숙재료", "고명·부재료", "세트·선물"];
  var FEATURED_IDS = ["dunggulle", "jakdukong", "bori", "chalog", "maekmundong", "p13353871560", "ssanghwa150", "dwaejigamja", "baeksuk", "p5693267337", "p13470488411", "p13693186347"];

  /* ---------------------------------------------------------------
     유틸
     --------------------------------------------------------------- */
  function won(n) { return Number(n).toLocaleString('ko-KR') + '원'; }
  function byId(id) {
    for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i];
    return null;
  }
  /* 변형(중량 옵션) 색인 — 상품 id와 옵션 id를 모두 { product, option } 으로 찾는다.
     통합 상품의 1kg·200g 같은 옵션도 장바구니·상세 링크에서 하나의 품목으로 다룬다.
     지운 중복 상품의 예전 링크·장바구니 id는 같은 품목의 옵션으로 이어 준다. */
  var ALIASES = { 'p13753916875': 'p13328191253' };
  var VARIANTS = (function () {
    var map = {};
    for (var i = 0; i < PRODUCTS.length; i++) {
      var p = PRODUCTS[i];
      map[p.id] = { product: p, option: {
        id: p.id, label: p.weight, price: p.price, listPrice: p.listPrice,
        name: p.name, storeNo: p.storeNo, soldOut: !!p.soldOut
      } };
      var opts = p.options || [];
      for (var j = 0; j < opts.length; j++) {
        if (!map[opts[j].id]) map[opts[j].id] = { product: p, option: opts[j] };
      }
    }
    return map;
  })();
  function variantById(id) { return VARIANTS[id] || VARIANTS[ALIASES[id]] || null; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function catCount(cat) {
    if (cat === '전체') return PRODUCTS.length;
    return PRODUCTS.filter(function (p) { return p.cat === cat; }).length;
  }

  /* ---------------------------------------------------------------
     장바구니 저장 (localStorage → 불가하면 메모리)
     --------------------------------------------------------------- */
  var KEY = 'cheongunnarae_cart_v1';
  var memoryCart = null;
  var storageOK = true;

  function readCart() {
    try {
      var raw = window.localStorage.getItem(KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      storageOK = false;
      return memoryCart || [];
    }
  }
  function writeCart(items) {
    memoryCart = items;
    try {
      window.localStorage.setItem(KEY, JSON.stringify(items));
    } catch (e) {
      storageOK = false;
    }
    paintCartCount();
  }
  function addToCart(id, qty) {
    var items = readCart();
    var found = null;
    for (var i = 0; i < items.length; i++) if (items[i].id === id) found = items[i];
    if (found) found.qty += qty;
    else items.push({ id: id, qty: qty });
    writeCart(items);
  }
  function setQty(id, qty) {
    var items = readCart();
    for (var i = 0; i < items.length; i++) {
      if (items[i].id === id) items[i].qty = qty;
    }
    writeCart(items.filter(function (it) { return it.qty > 0; }));
  }
  function removeItem(id) {
    writeCart(readCart().filter(function (it) { return it.id !== id; }));
  }
  function cartCount() {
    return readCart().reduce(function (s, it) { return s + it.qty; }, 0);
  }

  function cartLines() {
    return readCart().map(function (it) {
      var v = variantById(it.id);
      if (!v) return null;
      var o = v.option;
      return {
        id: it.id,
        product: v.product,
        option: o,
        name: o.name || v.product.name,
        img: v.product.img,
        weight: o.label || v.product.weight,
        price: o.price,
        qty: it.qty,
        line: o.price * it.qty
      };
    }).filter(Boolean);
  }
  function totals() {
    var lines = cartLines();
    var sub = lines.reduce(function (s, l) { return s + l.line; }, 0);
    var qty = lines.reduce(function (s, l) { return s + l.qty; }, 0);
    var ship = (sub === 0 || sub >= FREE_FROM) ? 0 : SHIPPING_FEE;
    return { sub: sub, ship: ship, total: sub + ship, qty: qty };
  }

  /* ---------------------------------------------------------------
     공통 UI
     --------------------------------------------------------------- */
  function paintCartCount() {
    var n = cartCount();
    var els = document.querySelectorAll('[data-cart-count]');
    for (var i = 0; i < els.length; i++) {
      els[i].textContent = n;
      els[i].style.display = n > 0 ? '' : 'none';
    }
  }

  function initNav() {
    var t = document.querySelector('.nav-toggle');
    var nav = document.querySelector('.nav');
    if (t && nav) {
      t.addEventListener('click', function () { nav.classList.toggle('open'); });
    }
  }

  function priceHTMLOf(price, listPrice) {
    var out = '';
    if (listPrice && listPrice > price) {
      out += '<span class="was">' + won(listPrice) + '</span>';
      out += '<span class="off">' + Math.round((1 - price / listPrice) * 100) + '%</span>';
    }
    out += '<span class="price">' + won(price) + '</span>';
    return out;
  }
  function priceHTML(p) { return priceHTMLOf(p.price, p.listPrice); }

  function cardHTML(p) {
    var optNote = (p.options && p.options.length > 1)
      ? '<span class="opt-note">옵션 ' + p.options.length + '가지</span>' : '';
    return '' +
      '<a class="card' + (p.soldOut ? ' is-soldout' : '') + '" href="product.html?id=' + p.id + '">' +
      '  <div class="card-thumb">' +
      (p.badge ? '<span class="badge">' + esc(p.badge) + '</span>' : '') +
      (p.soldOut ? '<span class="badge badge-sold">품절</span>' : '') +
      '    <img src="' + p.img + '" alt="' + esc(p.name) + '" loading="lazy">' +
      '  </div>' +
      '  <div class="card-body">' +
      '    <span class="cat">' + esc(p.cat) + '</span>' +
      '    <h3>' + esc(p.name) + '</h3>' +
      '    <p class="desc">' + esc(p.tagline) + '</p>' +
      '    <div class="price-row">' + priceHTML(p) + '<small>' + esc(p.weight) + '</small></div>' +
      '    ' + optNote +
      '  </div>' +
      '</a>';
  }

  /* ---------------------------------------------------------------
     index.html — 대표 상품 12종만
     --------------------------------------------------------------- */
  function initIndex() {
    var grid = document.getElementById('featured');
    if (!grid) return;
    var list = FEATURED_IDS.map(byId).filter(Boolean);
    grid.innerHTML = list.map(cardHTML).join('');
    var total = document.getElementById('total-count');
    if (total) total.textContent = PRODUCTS.length;
  }

  /* ---------------------------------------------------------------
     products.html — 전체 상품 + 카테고리 필터
     --------------------------------------------------------------- */
  function initProducts() {
    var grid = document.getElementById('all-products');
    var bar = document.getElementById('filters');
    if (!grid || !bar) return;

    var lead = document.getElementById('products-lead');
    if (lead) lead.textContent = '매일 마시는 물대용차부터 보양 재료까지, 청운나래가 정성껏 준비한 '
      + PRODUCTS.length + '가지입니다.';

    function paint(cat) {
      var list = cat === '전체' ? PRODUCTS : PRODUCTS.filter(function (p) { return p.cat === cat; });
      grid.innerHTML = list.map(cardHTML).join('');
      var btns = bar.querySelectorAll('button');
      for (var i = 0; i < btns.length; i++) {
        btns[i].className = btns[i].getAttribute('data-cat') === cat ? 'on' : '';
      }
      var now = document.getElementById('filter-count');
      if (now) now.textContent = list.length;
    }
    bar.innerHTML = CATS.map(function (c) {
      return '<button type="button" data-cat="' + c + '">' + c + ' <em>' + catCount(c) + '</em></button>';
    }).join('');
    bar.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('button') : null;
      if (b) paint(b.getAttribute('data-cat'));
    });
    paint('전체');
  }

  /* ---------------------------------------------------------------
     product.html — 상세 (중량 옵션 선택)
     --------------------------------------------------------------- */
  function initProduct() {
    var root = document.getElementById('product-detail');
    if (!root) return;
    var id = (new URLSearchParams(window.location.search)).get('id');
    var entry = variantById(id);          /* 중량 옵션 링크(?id=p13328191253)도 대표 상품 화면으로 연다 */
    var p = entry ? entry.product : (byId(id) || PRODUCTS[0]);
    var initOptId = entry ? entry.option.id : p.id;

    document.title = p.name + ' — 청운나래';
    var crumb = document.getElementById('crumb-name');
    if (crumb) crumb.textContent = p.name;

    var qty = 1;
    var current = entry || VARIANTS[p.id];
    var gal = (p.gallery && p.gallery.length) ? p.gallery : [p.img];
    var det = p.detail || [];

    var optBlock = '';
    if (p.options && p.options.length > 1) {
      optBlock = '' +
        '<div class="opt-row opt-row-block">' +
        '  <span class="opt-label">' + esc(p.groupName || '옵션') + ' <em>필수</em></span>' +
        '  <div class="opt-list" id="opt-list">' +
             p.options.map(function (o) {
               return '<label class="opt-item' + (o.soldOut ? ' is-soldout' : '') + '">' +
                 '<input type="radio" name="weight-opt" value="' + o.id + '"' +
                 (o.id === initOptId ? ' checked' : '') + (o.soldOut ? ' disabled' : '') + '>' +
                 '<span class="ol">' + esc(o.label) + '</span>' +
                 '<span class="op">' + (o.soldOut ? '품절' : won(o.price)) + '</span>' +
                 '</label>';
             }).join('') +
        '  </div>' +
        '</div>';
    }

    root.innerHTML = '' +
      '<div class="pd">' +
      '  <div>' +
      '    <div class="pd-media"><img id="pd-main" src="' + gal[0] + '" alt="' + esc(p.name) + '"></div>' +
      '    <div class="pd-thumbs" id="pd-thumbs">' +
             gal.map(function (g, i) {
               return '<img src="' + g + '" alt="" data-src="' + g + '" class="' + (i === 0 ? 'on' : '') + '" loading="lazy">';
             }).join('') +
      '    </div>' +
      '  </div>' +
      '  <div class="pd-info">' +
      '    <span class="cat">' + esc(p.cat) + '</span>' +
      '    <h1 id="pd-name">' + esc(p.name) + '</h1>' +
      '    <p class="sub">' + esc(p.tagline) + '</p>' +
      '    <div class="pd-price" id="pd-price-box">' + priceHTML(p) + '<span class="unit" id="pd-unit">/ ' + esc(p.weight) + '</span></div>' +
           optBlock +
      '    <p class="pd-desc">' + esc(p.desc) + '</p>' +
      '    <div class="opt-row">' +
      '      <span class="opt-label">수량</span>' +
      '      <div class="qty">' +
      '        <button type="button" id="q-minus" aria-label="수량 줄이기">−</button>' +
      '        <input id="q-val" type="text" value="1" inputmode="numeric" aria-label="수량">' +
      '        <button type="button" id="q-plus" aria-label="수량 늘리기">+</button>' +
      '      </div>' +
      '    </div>' +
      '    <div class="pd-actions">' +
      '      <button class="btn btn-ghost" id="btn-cart" type="button">장바구니 담기</button>' +
      '      <button class="btn btn-primary" id="btn-buy" type="button">바로 주문하기</button>' +
      '    </div>' +
      (p.soldOut ? '<p class="soldout-note">지금은 품절된 상품입니다. 재입고 전까지 주문할 수 없습니다.</p>' : '') +
      '    <dl class="pd-meta">' +
      '      <div><span class="k">원산지</span><span>' + esc(p.origin) + '</span></div>' +
      '      <div><span class="k">중량</span><span id="pd-weight">' + esc(p.weight) + '</span></div>' +
      '      <div><span class="k">보관 방법</span><span>' + esc(p.keep) + '</span></div>' +
      '      <div><span class="k">배송비</span><span>3,000원 · 35,000원 이상 구매 시 무료</span></div>' +
      '    </dl>' +
      '    <p class="ship-note">평일 오전 주문 건은 당일 로스팅 후 순차 발송됩니다. 제품 사진은 실제와 색상이 다를 수 있습니다.</p>' +
      '  </div>' +
      '</div>' +
      (det.length ?
      '<div class="detail-block">' +
      '  <h2>상세 정보</h2>' +
      '  <div class="detail-imgs">' +
             det.map(function (d) { return '<img src="' + d + '" alt="' + esc(p.name) + ' 상세 이미지" loading="lazy">'; }).join('') +
      '  </div>' +
      '</div>' : '') +
      '<div class="detail-block">' +
      '  <h2>상품 정보</h2>' +
      '  <div class="facts">' +
      '    <div><span class="k">제품명</span><span id="fact-name">' + esc(p.name) + '</span></div>' +
      '    <div><span class="k">스토어 상품명</span><span>' + esc(p.storeName) + '</span></div>' +
      '    <div><span class="k">상품번호</span><span id="fact-storeno">' + p.storeNo + '</span></div>' +
      '    <div><span class="k">식품 유형</span><span>침출차 · 농산물 가공품</span></div>' +
      '    <div><span class="k">원산지</span><span id="fact-origin">' + esc(p.origin) + '</span></div>' +
      '    <div><span class="k">보관 방법</span><span>' + esc(p.keep) + '</span></div>' +
      '    <div><span class="k">제조 · 판매</span><span>청운농장 (대표 임종윤) · 사업자등록번호 476-46-00850</span></div>' +
      '    <div><span class="k">반품 · 교환</span><span>수령 후 7일 이내 문의 (개봉한 식품은 반품 제한)</span></div>' +
      '  </div>' +
      '</div>';

    var main = document.getElementById('pd-main');
    var thumbs = document.getElementById('pd-thumbs');
    if (thumbs) {
      thumbs.addEventListener('click', function (e) {
        var t = e.target;
        if (t.tagName !== 'IMG') return;
        main.src = t.getAttribute('data-src');
        var all = thumbs.querySelectorAll('img');
        for (var i = 0; i < all.length; i++) all[i].className = '';
        t.className = 'on';
      });
    }

    /* 중량 옵션 → 가격 변경 */
    var priceBox = document.getElementById('pd-price-box');
    var unitEl = document.getElementById('pd-unit');
    var weightEl = document.getElementById('pd-weight');
    var nameEl = document.getElementById('pd-name');
    var factName = document.getElementById('fact-name');
    var factOrigin = document.getElementById('fact-origin');
    var factStoreNo = document.getElementById('fact-storeno');
    var optList = document.getElementById('opt-list');

    function selectOption(optId) {
      var v = variantById(optId);
      if (!v) return;
      current = v;
      var o = v.option;
      var optName = o.name || v.product.name;
      var optWeight = o.label || v.product.weight;
      priceBox.innerHTML = priceHTMLOf(o.price, o.listPrice) + '<span class="unit" id="pd-unit">/ ' + esc(optWeight) + '</span>';
      if (weightEl) weightEl.textContent = optWeight;
      if (unitEl) unitEl.textContent = '/ ' + optWeight;
      if (nameEl) nameEl.textContent = optName;
      if (factName) factName.textContent = optName;
      if (factStoreNo && o.storeNo) factStoreNo.textContent = o.storeNo;
      if (factOrigin) factOrigin.textContent = v.product.origin;
      /* 선택한 중량의 사진이 갤러리에 있으면 대표 이미지를 그 사진으로 바꿔 준다 */
      if (o.img && main) {
        for (var t = 0; t < v.product.gallery.length; t++) {
          if (v.product.gallery[t] === o.img) {
            main.src = o.img;
            var thumbImgs = thumbs ? thumbs.querySelectorAll('img') : [];
            for (var k = 0; k < thumbImgs.length; k++) thumbImgs[k].className = (k === t ? 'on' : '');
            break;
          }
        }
      }
      var btns = document.querySelectorAll('#btn-cart, #btn-buy');
      for (var i = 0; i < btns.length; i++) btns[i].disabled = !!o.soldOut;
      document.title = optName + ' — 청운나래';
      var crumbEl = document.getElementById('crumb-name');
      if (crumbEl) crumbEl.textContent = optName;
    }
    if (optList) {
      optList.addEventListener('change', function (e) {
        if (e.target && e.target.name === 'weight-opt') selectOption(e.target.value);
      });
      selectOption(initOptId);
    }

    var qv = document.getElementById('q-val');
    function setQ(n) {
      qty = Math.max(1, Math.min(99, n || 1));
      qv.value = qty;
    }
    document.getElementById('q-minus').addEventListener('click', function () { setQ(qty - 1); });
    document.getElementById('q-plus').addEventListener('click', function () { setQ(qty + 1); });
    qv.addEventListener('change', function () { setQ(parseInt(qv.value, 10)); });

    function toast(msg) {
      var el = document.createElement('div');
      el.textContent = msg;
      el.className = 'toast';
      document.body.appendChild(el);
      setTimeout(function () { el.style.opacity = '0'; el.style.transition = 'opacity .35s'; }, 1700);
      setTimeout(function () { el.remove(); }, 2100);
    }

    var btnCart = document.getElementById('btn-cart');
    var btnBuy = document.getElementById('btn-buy');
    if (current && current.option.soldOut) { btnCart.disabled = true; btnBuy.disabled = true; }

    btnCart.addEventListener('click', function () {
      if (!current || current.option.soldOut) return;
      addToCart(current.option.id, qty);
      toast('장바구니에 담았습니다. (' + (current.option.name || current.product.name) + ' ' + qty + '개)');
    });
    btnBuy.addEventListener('click', function () {
      if (!current || current.option.soldOut) return;
      addToCart(current.option.id, qty);
      window.location.href = 'order.html';
    });
  }

  /* ---------------------------------------------------------------
     cart.html
     --------------------------------------------------------------- */
  function initCart() {
    var box = document.getElementById('cart-body');
    if (!box) return;

    function paint() {
      var lines = cartLines();
      if (!lines.length) {
        box.innerHTML = '' +
          '<div class="empty">' +
          '  <h2>장바구니가 비어 있습니다</h2>' +
          '  <p>지금 정성껏 볶아 둔 차를 골라 보세요.</p>' +
          '  <a class="btn btn-primary" href="products.html">전체 상품 보기</a>' +
          '</div>';
        return;
      }
      var t = totals();
      var rows = lines.map(function (l) {
        return '' +
          '<div class="cart-item">' +
          '  <div class="thumb"><img src="' + l.img + '" alt="' + esc(l.name) + '" loading="lazy"></div>' +
          '  <div>' +
          '    <h3>' + esc(l.name) + '</h3>' +
          '    <p class="meta">' + esc(l.weight) + ' · ' + won(l.price) + '</p>' +
          '    <div class="ctrl-row">' +
          '      <div class="qty sm">' +
          '        <button type="button" data-act="minus" data-id="' + l.id + '" aria-label="수량 줄이기">−</button>' +
          '        <input type="text" value="' + l.qty + '" data-id="' + l.id + '" inputmode="numeric" aria-label="수량">' +
          '        <button type="button" data-act="plus" data-id="' + l.id + '" aria-label="수량 늘리기">+</button>' +
          '      </div>' +
          '      <button class="link-quiet" type="button" data-act="remove" data-id="' + l.id + '">삭제</button>' +
          '    </div>' +
          '  </div>' +
          '  <div class="line-total">' + won(l.line) + '</div>' +
          '</div>';
      }).join('');

      var remain = FREE_FROM - t.sub;
      var hint = (remain > 0 && t.ship > 0)
        ? '<div class="ship-hint">' + won(remain) + ' 더 담으면 배송비 3,000원이 무료가 됩니다.</div>'
        : (t.ship === 0 ? '<div class="ship-hint">35,000원 이상 주문으로 배송비가 무료입니다.</div>' : '');

      box.innerHTML = '' +
        '<div class="cart-layout">' +
        '  <div>' +
        '    <div class="cart-list">' + rows + '</div>' +
        '    <div style="margin-top:22px;display:flex;gap:10px;flex-wrap:wrap">' +
        '      <a class="btn btn-quiet" href="products.html">계속 쇼핑하기</a>' +
        '    </div>' +
        '  </div>' +
        '  <aside class="summary">' +
        '    <h2>주문 금액</h2>' +
        '    <div class="row"><span>상품 금액 (' + t.qty + '개)</span><span>' + won(t.sub) + '</span></div>' +
        '    <div class="row"><span>배송비</span><span>' + (t.ship === 0 ? '무료' : won(t.ship)) + '</span></div>' +
        '    <div class="row total"><span>결제 예정 금액</span><strong>' + won(t.total) + '</strong></div>' +
               hint +
        '    <a class="btn btn-primary btn-lg btn-block" href="order.html">주문하기</a>' +
        '    <p class="note">35,000원 이상 구매 시 배송비 무료, 미만일 경우 3,000원이 부과됩니다.</p>' +
        '  </aside>' +
        '</div>';

      box.onclick = onCartClick;
      box.onchange = onCartChange;
    }

    function onCartClick(e) {
      var b = e.target.closest ? e.target.closest('button[data-act]') : null;
      if (!b) return;
      var id = b.getAttribute('data-id');
      var act = b.getAttribute('data-act');
      var line = cartLines().filter(function (l) { return l.id === id; })[0];
      if (act === 'remove') { removeItem(id); paint(); return; }
      if (!line) return;
      if (act === 'plus') setQty(id, line.qty + 1);
      if (act === 'minus') setQty(id, line.qty - 1);
      paint();
    }
    function onCartChange(e) {
      if (e.target.tagName !== 'INPUT') return;
      var id = e.target.getAttribute('data-id');
      var v = parseInt(e.target.value, 10);
      setQty(id, isNaN(v) ? 1 : v);
      paint();
    }

    paint();
  }

  /* ---------------------------------------------------------------
     order.html / payment.html — 무통장 입금(계좌이체) 주문
     --------------------------------------------------------------- */
  function pad2(n) { n = String(n); return n.length < 2 ? '0' + n : n; }
  function kstStamp(d) {
    var t = new Date(d.getTime() + 9 * 3600 * 1000);
    return {
      ymd: t.getUTCFullYear() + pad2(t.getUTCMonth() + 1) + pad2(t.getUTCDate()),
      text: t.getUTCFullYear() + '-' + pad2(t.getUTCMonth() + 1) + '-' + pad2(t.getUTCDate())
        + ' ' + pad2(t.getUTCHours()) + ':' + pad2(t.getUTCMinutes())
    };
  }
  function newOrderNo(d) {
    var rnd;
    try {
      var a = new Uint32Array(1);
      window.crypto.getRandomValues(a);
      rnd = 1000 + (a[0] % 9000);
    } catch (e) {
      rnd = Math.floor(1000 + Math.random() * 9000);
    }
    return 'CN' + kstStamp(d).ymd + '-' + rnd;
  }
  function cellWidth(s) {
    var w = 0, str = String(s == null ? '' : s);
    for (var i = 0; i < str.length; i++) {
      var c = str.charCodeAt(i);
      if ((c >= 0x1100 && c <= 0x115F) || (c >= 0x2E80 && c <= 0xA4CF) ||
          (c >= 0xAC00 && c <= 0xD7A3) || (c >= 0xF900 && c <= 0xFAFF) ||
          (c >= 0xFE30 && c <= 0xFE4F) || (c >= 0xFF00 && c <= 0xFF60) ||
          (c >= 0xFFE0 && c <= 0xFFE6)) w += 2;
      else w += 1;
    }
    return w;
  }
  function padCell(s, width) {
    s = String(s == null ? '' : s);
    var gap = width - cellWidth(s);
    return s + (gap > 0 ? new Array(gap + 1).join(' ') : '');
  }
  function textTable(headers, rows, rightCols) {
    var widths = headers.map(function (h, i) {
      var w = cellWidth(h);
      for (var r = 0; r < rows.length; r++) w = Math.max(w, cellWidth(rows[r][i]));
      return w;
    });
    function line(cells) {
      return cells.map(function (c, i) {
        c = String(c == null ? '' : c);
        if (rightCols && rightCols[i]) return padCell('', widths[i] - cellWidth(c)) + c;
        return padCell(c, widths[i]);
      }).join(' | ');
    }
    var sep = widths.map(function (w) { return new Array(w + 3).join('-'); }).join('-+-');
    return [line(headers), sep].concat(rows.map(line)).join('\n');
  }

  function buildOrderText(o) {
    var itemRows = o.lines.map(function (l) {
      var label = l.name + (l.weight && l.name.indexOf(l.weight) < 0 ? ' / ' + l.weight : '');
      return [label, l.qty + '개', won(l.line)];
    });
    var out = [];
    out.push('청운나래 자사몰 주문서' + (o.test ? ' [테스트]' : ''));
    out.push('');
    out.push('주문번호: ' + o.orderNo);
    out.push('주문일시: ' + o.atText + ' (한국시간)');
    out.push('결제방법: 무통장 입금(계좌이체)');
    out.push('');
    out.push('[주문 상품]');
    out.push(textTable(['상품 / 옵션', '수량', '금액'], itemRows, [false, true, true]));
    out.push('');
    out.push('상품금액: ' + won(o.sub));
    out.push('배송비: ' + (o.ship === 0 ? '무료' : won(o.ship)));
    out.push('총 입금금액: ' + won(o.total));
    out.push('');
    out.push('[주문자]');
    out.push('이름: ' + o.orderer);
    out.push('연락처: ' + o.ordererPhone);
    if (o.ordererEmail) out.push('이메일: ' + o.ordererEmail);
    out.push('입금자명: ' + o.payer + (o.payer === o.orderer ? ' (주문자명과 같음)' : ' (주문자명과 다름)'));
    out.push('');
    out.push('[받는 분]');
    out.push('이름: ' + o.receiver);
    out.push('연락처: ' + o.receiverPhone);
    out.push('주소: (' + o.postcode + ') ' + o.addr + ' ' + o.addrDetail);
    out.push('배송메모: ' + (o.memo || '-'));
    out.push('');
    out.push('[입금 안내]');
    out.push(ORDER.bank + ' ' + ORDER.account + ' (예금주: ' + ORDER.holder + ')');
    out.push('입금자명을 주문자명으로 적어 주세요.');
    out.push('입금 확인 후 순차 발송합니다.');
    out.push('문의: ' + ORDER.phone);
    return out.join('\n');
  }

  function sendOrder(o) {
    var fd = new FormData();
    fd.append('access_key', ORDER.accessKey);
    fd.append('subject', (o.test ? '[테스트] ' : '') + '[청운나래 주문] ' + o.orderNo + ' / ' + o.orderer + ' / ' + won(o.total));
    fd.append('from_name', '청운나래 자사몰');
    fd.append('name', o.orderer);
    if (o.ordererEmail) fd.append('email', o.ordererEmail);
    fd.append('botcheck', '');
    fd.append('order_no', o.orderNo);
    fd.append('total', String(o.total));
    fd.append('message', o.orderText);
    return fetch(ORDER.endpoint, {
      method: 'POST',
      body: fd,
      headers: { 'Accept': 'application/json' }
    }).then(function (res) {
      return res.text().then(function (txt) {
        var data = null;
        try { data = JSON.parse(txt); } catch (e) { data = null; }
        if (!res.ok || !data || data.success !== true) {
          var msg = (data && data.message) ? data.message : ('HTTP ' + res.status);
          throw new Error(msg);
        }
        return data;
      });
    });
  }

  function saveOrder(o) {
    try { window.sessionStorage.setItem(ORDER.storageKey, JSON.stringify(o)); } catch (e) {}
  }
  function loadOrder() {
    try { return JSON.parse(window.sessionStorage.getItem(ORDER.storageKey) || 'null'); } catch (e) { return null; }
  }

  function initOrder() {
    var sum = document.getElementById('order-summary');
    if (!sum) return;
    var lines = cartLines();

    if (!lines.length) {
      document.getElementById('order-main').innerHTML = '' +
        '<div class="empty">' +
        '  <h2>주문할 상품이 없습니다</h2>' +
        '  <p>장바구니에 상품을 담은 뒤 주문서로 이동해 주세요.</p>' +
        '  <a class="btn btn-primary" href="products.html">전체 상품 보기</a>' +
        '</div>';
      return;
    }

    var t = totals();
    sum.innerHTML = '' +
      '<h2>주문 상품</h2>' +
      '<div class="items">' +
         lines.map(function (l) {
           return '<div class="item">' +
             '<img src="' + l.img + '" alt="">' +
             '<span class="nm">' + esc(l.name) + '<br><span style="color:#6F675C;font-size:12px">' + esc(l.weight) + ' · ' + l.qty + '개</span></span>' +
             '<span>' + won(l.line) + '</span>' +
             '</div>';
         }).join('') +
      '</div>' +
      '<div class="row"><span>상품 금액</span><span>' + won(t.sub) + '</span></div>' +
      '<div class="row"><span>배송비</span><span>' + (t.ship === 0 ? '무료' : won(t.ship)) + '</span></div>' +
      '<div class="row total"><span>총 입금 금액</span><strong>' + won(t.total) + '</strong></div>' +
      '<p class="note">주문 후 ' + ORDER.bank + ' ' + ORDER.account + ' (예금주 ' + ORDER.holder + ')로 입금해 주시면 확인하고 보내 드립니다.</p>';

    var form = document.getElementById('order-form');
    if (!form) return;
    var TEST_MODE = /[?&]test=1\b/.test(window.location.search);
    var submitting = false;

    function mark(el, bad) {
      var f = el.closest('.field');
      if (f) f.classList.toggle('has-error', bad);
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (submitting) return;
      var ok = true;
      var need = ['orderer_name', 'orderer_phone', 'receiver_name', 'receiver_phone', 'addr', 'addr_detail', 'postcode'];
      need.forEach(function (n) {
        var el = form.elements[n];
        if (!el) return;
        var bad = !el.value.trim();
        mark(el, bad);
        if (bad) ok = false;
      });
      var agreeTerms = form.elements['agree_terms'];
      var termsErr = document.getElementById('terms-error');
      if (agreeTerms && !agreeTerms.checked) { if (termsErr) termsErr.style.display = 'block'; ok = false; }
      else { if (termsErr) termsErr.style.display = 'none'; }
      var agree = form.elements['agree_privacy'];
      var agreeErr = document.getElementById('agree-error');
      if (!agree.checked) { if (agreeErr) agreeErr.style.display = 'block'; ok = false; }
      else { if (agreeErr) agreeErr.style.display = 'none'; }

      if (!ok) {
        var first = form.querySelector('.field.has-error input');
        if (first) first.focus();
        return;
      }

      var currentLines = cartLines();
      if (!currentLines.length) { window.location.reload(); return; }
      var currentTotals = totals();
      var now = new Date();
      var stamp = kstStamp(now);
      var ordererName = form.elements['orderer_name'].value.trim();
      var payerEl = form.elements['payer_name'];
      var payer = (payerEl && payerEl.value.trim()) ? payerEl.value.trim() : ordererName;
      var order = {
        orderNo: newOrderNo(now),
        at: now.toISOString(),
        atText: stamp.text,
        test: TEST_MODE,
        status: 'sending',
        orderer: ordererName,
        ordererPhone: form.elements['orderer_phone'].value.trim(),
        ordererEmail: form.elements['orderer_email'] ? form.elements['orderer_email'].value.trim() : '',
        payer: payer,
        receiver: form.elements['receiver_name'].value.trim(),
        receiverPhone: form.elements['receiver_phone'].value.trim(),
        postcode: form.elements['postcode'].value.trim(),
        addr: form.elements['addr'].value.trim(),
        addrDetail: form.elements['addr_detail'].value.trim(),
        memo: form.elements['memo'] ? form.elements['memo'].value.trim() : '',
        lines: currentLines.map(function (l) {
          return { id: l.id, name: l.name, weight: l.weight, img: l.img, qty: l.qty, price: l.price, line: l.line };
        }),
        qty: currentTotals.qty,
        sub: currentTotals.sub,
        ship: currentTotals.ship,
        total: currentTotals.total
      };
      order.orderText = buildOrderText(order);
      saveOrder(order);

      submitting = true;
      var btn = form.querySelector('button[type="submit"]');
      if (!btn) btn = document.querySelector('button[type="submit"][form="order-form"]');
      var btnLabel = btn ? btn.textContent : '';
      if (btn) { btn.disabled = true; btn.textContent = '주문 보내는 중…'; }

      sendOrder(order).then(function () {
        order.status = 'sent';
        saveOrder(order);
        writeCart([]);                       /* 전송 성공 시 장바구니를 비운다 */
        window.location.href = 'payment.html';
      }).catch(function (err) {
        order.status = 'failed';
        order.error = (err && err.message) ? String(err.message) : '전송 오류';
        saveOrder(order);                    /* 실패해도 주문 내용을 남겨 입금 안내 화면에서 보여 준다 */
        window.location.href = 'payment.html';
      });
      if (btn) setTimeout(function () { if (submitting) { btn.disabled = false; btn.textContent = btnLabel; } }, 1500);
    });
  }

  /* ---------------------------------------------------------------
     payment.html — 주문 완료 · 입금 안내
     --------------------------------------------------------------- */
  function payIcon(ok) {
    if (ok) {
      return '<span class="icon">' +
        '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">' +
        '<path d="M4 12.5l5 5L20 6.5"/></svg></span>';
    }
    return '<span class="icon">' +
      '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">' +
      '<path d="M12 3l10 18H2L12 3z"/><path d="M12 10v5"/><circle cx="12" cy="18" r=".6"/></svg></span>';
  }

  function bankBoxHTML(order) {
    var payerNote;
    if (order && order.payer && order.payer !== order.orderer) {
      payerNote = '입금자명은 <strong>' + esc(order.payer) + '</strong>으로 적어 주세요. (주문자명: ' + esc(order.orderer) + ')';
    } else {
      payerNote = '입금자명을 주문자명으로 적어 주세요. (주문자명: <strong>' + esc(order ? order.orderer : '') + '</strong>)';
    }
    return '' +
      '<div class="bank-box">' +
      '  <div class="bank-row"><span>입금 계좌</span><strong>' + ORDER.bank + ' ' + ORDER.account + '</strong></div>' +
      '  <div class="bank-row"><span>예금주</span><strong>' + ORDER.holder + '</strong></div>' +
      '  <div class="bank-row"><span>입금할 금액</span><strong class="amount">' + won(order.total) + '</strong></div>' +
      '  <p class="bank-note">' + payerNote + '<br>입금 확인 후 순차 발송합니다.<br>문의: <a href="tel:' + ORDER.phone.replace(/-/g, '') + '">' + ORDER.phone + '</a></p>' +
      '</div>';
  }

  function paintPayment(order) {
    var guide = document.getElementById('pay-guide');
    var box = document.getElementById('pay-summary');
    var sent = order.status === 'sent';
    var payerCheck = (order.payer && order.payer !== order.orderer)
      ? '입금자명은 ' + esc(order.payer) + '으로 적어 주세요. (주문자명: ' + esc(order.orderer) + ')'
      : '입금자명을 주문자명으로 적어 주세요. (주문자명: ' + esc(order.orderer) + ')' + '';

    if (guide) {
      var head = sent
        ? payIcon(true) +
          '<h1>주문이 접수되었습니다</h1>' +
          '<p>아래 계좌로 <strong>' + won(order.total) + '</strong>을 입금해 주시면 확인 후 순차 발송합니다.</p>'
        : payIcon(false) +
          '<h1>주문 전송에 실패했습니다</h1>' +
          '<p>주문 내용은 아래에 그대로 남아 있습니다. <strong>전화 또는 문자(' + ORDER.phone + ')</strong>로 주문번호 <strong>' + esc(order.orderNo) + '</strong>를 알려 주시면 확인해 드립니다. 아래 계좌로 입금하셔도 됩니다.</p>';
      var info = '' +
        '<div class="order-info">' +
        '  <div class="oi-row"><span>주문번호</span><strong class="order-no">' + esc(order.orderNo) + '</strong></div>' +
        '  <div class="oi-row"><span>입금할 금액</span><strong>' + won(order.total) + '</strong></div>' +
        '  <div class="oi-row"><span>받는 분</span><span>' + esc(order.receiver) + ' · ' + esc(order.receiverPhone) + '</span></div>' +
        '  <div class="oi-row"><span>주소</span><span>(' + esc(order.postcode) + ') ' + esc(order.addr) + ' ' + esc(order.addrDetail) + '</span></div>' +
        '</div>' +
        bankBoxHTML(order) +
        '<div class="box">' +
        '  <strong>입금 전에 확인해 주세요</strong><br>' +
        '  · ' + payerCheck + '<br>' +
        '  · 입금 확인 후 순차 발송합니다.<br>' +
        '  · 주문 변경·문의: ' + ORDER.phone + '<br>' +
        '  · 이 화면을 캡처해 두시면 주문번호를 다시 확인하기 편합니다.' +
        '</div>' +
        (sent
          ? '<div class="pay-actions">' +
            '  <a class="btn btn-primary" href="products.html">쇼핑 계속하기</a>' +
            '  <a class="btn btn-ghost" href="index.html">홈으로</a>' +
            '</div>'
          : '<div class="pay-actions">' +
            '  <button class="btn btn-primary" type="button" id="btn-retry-order">주문 다시 보내기</button>' +
            '  <a class="btn btn-ghost" href="tel:' + ORDER.phone.replace(/-/g, '') + '">전화로 알리기</a>' +
            '</div>' +
            '<div class="pay-actions" style="margin-top:10px">' +
            '  <a class="btn btn-quiet" href="products.html">쇼핑 계속하기</a>' +
            '</div>');
      guide.innerHTML = head + info;

      var retry = document.getElementById('btn-retry-order');
      if (retry) retry.addEventListener('click', function () {
        retry.disabled = true;
        retry.textContent = '보내는 중…';
        sendOrder(order).then(function () {
          order.status = 'sent';
          order.error = '';
          saveOrder(order);
          writeCart([]);
          paintPayment(order);
          window.scrollTo(0, 0);
        }).catch(function (err) {
          order.error = (err && err.message) ? String(err.message) : '전송 오류';
          saveOrder(order);
          retry.disabled = false;
          retry.textContent = '주문 다시 보내기';
          alert('전송에 다시 실패했습니다. ' + ORDER.phone + '로 전화나 문자로 알려 주세요.');
        });
      });
    }

    if (box) {
      box.innerHTML = '' +
        '<h2>주문 내용</h2>' +
        '<div class="items">' +
        order.lines.map(function (l) {
          return '<div class="item">' +
            (l.img ? '<img src="' + esc(l.img) + '" alt="">' : '') +
            '<span class="nm">' + esc(l.name) + '<br><span style="color:#6F675C;font-size:12px">' + esc(l.weight) + ' · ' + l.qty + '개</span></span>' +
            '<span>' + won(l.line) + '</span></div>';
        }).join('') +
        '</div>' +
        '<div class="row"><span>상품 금액</span><span>' + won(order.sub) + '</span></div>' +
        '<div class="row"><span>배송비</span><span>' + (order.ship === 0 ? '무료' : won(order.ship)) + '</span></div>' +
        '<div class="row total"><span>총 입금 금액</span><strong>' + won(order.total) + '</strong></div>' +
        '<div class="row"><span>주문자</span><span>' + esc(order.orderer) + ' · ' + esc(order.ordererPhone) + '</span></div>' +
        '<div class="row"><span>입금자명</span><span>' + esc(order.payer) + (order.payer === order.orderer ? '' : ' (주문자와 다름)') + '</span></div>' +
        (order.memo ? '<div class="row"><span>배송 메모</span><span>' + esc(order.memo) + '</span></div>' : '');
    }
  }

  function initPayment() {
    var guide = document.getElementById('pay-guide');
    var box = document.getElementById('pay-summary');
    if (!guide && !box) return;
    var order = loadOrder();
    if (!order || !order.lines || !order.lines.length) {
      if (guide) {
        guide.innerHTML = '' +
          '<h1>입금 안내를 표시할 주문이 없습니다</h1>' +
          '<p>주문서를 작성하시면 이 화면에서 입금 계좌와 주문 내용을 안내해 드립니다.</p>' +
          '<div class="pay-actions"><a class="btn btn-primary" href="products.html">상품 보기</a></div>';
      }
      if (box) box.innerHTML = '';
      return;
    }
    paintPayment(order);
  }

  /* ---------------------------------------------------------------
     시작
     --------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', function () {
    initNav();
    paintCartCount();
    var page = document.body.getAttribute('data-page');
    if (page === 'index') initIndex();
    if (page === 'products') initProducts();
    if (page === 'product') initProduct();
    if (page === 'cart') initCart();
    if (page === 'order') initOrder();
    if (page === 'payment') initPayment();
  });

  window.청운나래 = { PRODUCTS: PRODUCTS, storageOK: function () { return storageOK; } };
})();
