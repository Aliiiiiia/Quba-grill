const WHATSAPP_NUMBER = '966555010203';

const menuItems = [
  {
    id: 'chicken', image: 'assets/hero-shawarma.webp', category: 'shawarma', price: 14, badge: { en: 'Bestseller', ar: 'الأكثر طلباً' , ru: 'Хит'},
    name: { en: 'Classic Chicken Shawarma', ar: 'شاورما دجاج كلاسيكية' , ru: 'Классическая шаурма с курицей'},
    description: { en: 'Charcoal chicken, garlic toum, pickles and fries in warm saj bread.', ar: 'دجاج على الفحم، ثومية، مخلل وبطاطس في خبز صاج ساخن.' , ru: 'Курица на углях, чесночный соус тум, солёные огурцы и картофель в тёплом хлебе садж.'}
  },
  {
    id: 'beef', image: 'assets/shawarma-plate.webp', category: 'shawarma', price: 18, badge: { en: 'Charcoal-fired', ar: 'على الفحم' , ru: 'На углях'},
    name: { en: 'Classic Beef Shawarma', ar: 'شاورما لحم كلاسيكية' , ru: 'Классическая шаурма с говядиной'},
    description: { en: 'Flame-grilled beef, tahini, parsley, sumac onions and tomato.', ar: 'لحم مشوي على اللهب، طحينة، بقدونس، بصل بالسماق وطماطم.' , ru: 'Говядина на открытом огне, тахини, петрушка, лук с сумахом и томаты.'}
  },
  {
    id: 'falafel', image: 'assets/falafel-plate.webp', category: 'shawarma', price: 12, badge: { en: 'Vegetarian', ar: 'نباتي' , ru: 'Вегетарианская'},
    name: { en: 'Crisp Falafel Wrap', ar: 'ساندويتش فلافل مقرمش' , ru: 'Шаурма с фалафелем'},
    description: { en: 'Herb falafel, hummus, tahini, pickles and crunchy seasonal salad.', ar: 'فلافل بالأعشاب، حمص، طحينة، مخلل وسلطة موسمية مقرمشة.' , ru: 'Фалафель с зеленью, хумус, тахини, маринованные овощи и хрустящий сезонный салат.'}
  },
  {
    id: 'mixed', image: 'assets/charcoal-grill.webp', category: 'shawarma', price: 19,
    name: { en: 'Quba Mixed Shawarma', ar: 'شاورما قباء مشكلة' , ru: 'Фирменная шаурма Quba'},
    description: { en: 'Chicken and beef, smoked garlic sauce, pickles and our signature shatta.', ar: 'دجاج ولحم، صلصة ثوم مدخنة، مخلل وشطة قباء الخاصة.' , ru: 'Курица и говядина, дымный чесночный соус, солёные огурцы и фирменная шатта.'}
  },
  {
    id: 'chicken-combo', image: 'assets/hero-shawarma.webp', category: 'combos', price: 24, badge: { en: 'Popular', ar: 'مفضلة' , ru: 'Популярно'},
    name: { en: 'Chicken Shawarma Combo', ar: 'وجبة شاورما دجاج' , ru: 'Комбо с куриной шаурмой'},
    description: { en: 'Classic chicken shawarma, seasoned fries and your choice of soft drink.', ar: 'شاورما دجاج كلاسيكية، بطاطس متبلة ومشروب غازي من اختيارك.' , ru: 'Классическая куриная шаурма, картофель фри со специями и прохладительный напиток на выбор.'}
  },
  {
    id: 'beef-combo', image: 'assets/shawarma-plate.webp', category: 'combos', price: 29,
    name: { en: 'Beef Shawarma Combo', ar: 'وجبة شاورما لحم' , ru: 'Комбо с говяжьей шаурмой'},
    description: { en: 'Classic beef shawarma, seasoned fries and your choice of soft drink.', ar: 'شاورما لحم كلاسيكية، بطاطس متبلة ومشروب غازي من اختيارك.' , ru: 'Классическая шаурма с говядиной, картофель фри со специями и прохладительный напиток на выбор.'}
  },
  {
    id: 'duo', image: 'assets/falafel-plate.webp', category: 'combos', price: 45, badge: { en: 'For two', ar: 'لشخصين' , ru: 'На двоих'},
    name: { en: 'Madinah Duo', ar: 'وجبة المدينة لشخصين' , ru: 'Комбо «Медина» на двоих'},
    description: { en: 'Two chicken shawarmas, loaded fries, two sauces and two soft drinks.', ar: 'شاورما دجاج لشخصين، بطاطس محملة، صلصتان ومشروبان غازيان.' , ru: 'Две куриные шаурмы, картофель с добавками, два соуса и два напитка.'}
  },
  {
    id: 'family', image: 'assets/charcoal-grill.webp', category: 'combos', price: 79,
    name: { en: 'Family Gathering Box', ar: 'صندوق العائلة' , ru: 'Семейный набор'},
    description: { en: 'Four shawarmas of your choice, family fries, four sauces and a 1L drink.', ar: 'أربع شاورما من اختيارك، بطاطس عائلية، أربع صلصات ومشروب ١ لتر.' , ru: 'Четыре шаурмы на выбор, большой картофель, четыре соуса и напиток 1 л.'}
  },
  {
    id: 'fries', category: 'sides', price: 8,
    name: { en: 'Quba Seasoned Fries', ar: 'بطاطس قباء المتبلة' , ru: 'Картофель фри Quba'},
    description: { en: 'Crisp fries, smoked paprika salt and a side of garlic toum.', ar: 'بطاطس مقرمشة، ملح بالبابريكا المدخنة وثومية جانبية.' , ru: 'Хрустящий картофель, соль с копчёной паприкой и чесночный соус тум.'}
  },
  {
    id: 'lemonade', image: 'assets/mint-lemonade.webp', category: 'sides', price: 9, badge: { en: 'Fresh', ar: 'طازج' , ru: 'Свежий'},
    name: { en: 'Mint Lemonade', ar: 'ليمونادة بالنعناع' , ru: 'Лимонад с мятой'},
    description: { en: 'Fresh lemon, mint and a light touch of sweetness over crushed ice.', ar: 'ليمون طازج ونعناع مع حلاوة خفيفة وثلج مجروش.' , ru: 'Свежий лимон, мята и лёгкая сладость со льдом.'}
  },
  {
    id: 'soft-drink', image: 'assets/soft-drink.webp', category: 'sides', price: 5,
    name: { en: 'Soft Drink', ar: 'مشروب غازي' , ru: 'Прохладительный напиток'},
    description: { en: 'Choose from the available chilled cans in store.', ar: 'اختر من المشروبات المعلبة المبردة المتوفرة في المتجر.' , ru: 'Выберите холодную банку из ассортимента заведения.'}
  },
  {
    id: 'water', image: 'assets/mineral-water.webp', category: 'sides', price: 3,
    name: { en: 'Mineral Water', ar: 'مياه معدنية' , ru: 'Минеральная вода'},
    description: { en: 'Chilled 330 ml bottle.', ar: 'زجاجة مبردة ٣٣٠ مل.' , ru: 'Охлаждённая бутылка 330 мл.'}
  },
  {
    id: 'toum', image: 'assets/garlic-toum.webp', category: 'sauces', price: 2,
    name: { en: 'Garlic Toum', ar: 'ثومية' , ru: 'Чесночный соус тум'},
    description: { en: 'Whipped garlic, lemon and oil — fluffy, bright and bold.', ar: 'ثوم مخفوق مع ليمون وزيت — خفيفة وغنية بالنكهة.' , ru: 'Взбитый чеснок, лимон и масло — воздушный и яркий вкус.'}
  },
  {
    id: 'tahini', image: 'assets/tahini-sauce.webp', category: 'sauces', price: 2,
    name: { en: 'Tahini Sauce', ar: 'صلصة طحينة' , ru: 'Соус тахини'},
    description: { en: 'Sesame tahini, lemon and a pinch of cumin.', ar: 'طحينة سمسم مع ليمون ورشة كمون.' , ru: 'Кунжутная паста, лимон и щепотка зиры.'}
  },
  {
    id: 'shatta', image: 'assets/smoked-shatta.webp', category: 'sauces', price: 2, badge: { en: 'Spicy', ar: 'حار' , ru: 'Остро'},
    name: { en: 'Smoked Shatta', ar: 'شطة مدخنة' , ru: 'Копчёная шатта'},
    description: { en: 'Red chilli, roasted pepper and a gentle charcoal smokiness.', ar: 'فلفل أحمر وفلفل مشوي مع نكهة دخان الفحم الخفيفة.' , ru: 'Красный чили, запечённый перец и лёгкий аромат углей.'}
  }
];

const ui = {
  added: { en: 'added to your order', ar: 'أضيف إلى طلبك' , ru: 'добавлено в заказ'},
  emptyMessage: { en: 'Add at least one item before sending your order.', ar: 'أضف صنفاً واحداً على الأقل قبل إرسال الطلب.' , ru: 'Добавьте хотя бы одно блюдо перед отправкой заказа.'},
  cleared: { en: 'Your order has been cleared.', ar: 'تم مسح طلبك.' , ru: 'Заказ очищен.'},
  add: { en: 'Add', ar: 'أضف' , ru: 'Добавить'},
  addAria: { en: 'Add to order', ar: 'أضف إلى الطلب' , ru: 'Добавить в заказ'},
  remove: { en: 'Remove', ar: 'إزالة' , ru: 'Удалить'},
  decrease: { en: 'Decrease quantity', ar: 'تقليل الكمية' , ru: 'Уменьшить количество'},
  increase: { en: 'Increase quantity', ar: 'زيادة الكمية' , ru: 'Увеличить количество'},
  items: { en: 'items', ar: 'أصناف' , ru: 'поз.'},
  total: { en: 'Total', ar: 'الإجمالي' , ru: 'Итого'}
};

let currentLanguage = 'en';
let activeFilter = 'all';
const cart = new Map();
const menuGrid = document.querySelector('#menu-grid');
const cartDialog = document.querySelector('#cart-dialog');
const navDialog = document.querySelector('#nav-dialog');
const cartItems = document.querySelector('#cart-items');
const cartEmpty = document.querySelector('#cart-empty');
const checkout = document.querySelector('#whatsapp-checkout');
const toast = document.querySelector('#toast');
let toastTimer;

function currency() {
  return currentLanguage === 'ar' ? 'ر.س' : 'SAR';
}

function money(value) {
  return `${value} <small>${currency()}</small>`;
}

function itemById(id) {
  return menuItems.find(item => item.id === id);
}

function cartQuantity() {
  return [...cart.values()].reduce((sum, quantity) => sum + quantity, 0);
}

function cartTotal() {
  return [...cart.entries()].reduce((sum, [id, quantity]) => sum + itemById(id).price * quantity, 0);
}

function whatsappUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function generalWhatsappMessage() {
  const messages = {
    en: 'Hello Quba Grill! I would like to place an order.',
    ar: 'مرحباً قباء غريل! أرغب في تقديم طلب.',
    ru: 'Здравствуйте, Quba Grill! Хочу сделать заказ.'
  };
  return messages[currentLanguage];
}

function orderWhatsappMessage() {
  const lines = [...cart.entries()].map(([id, quantity]) => {
    const item = itemById(id);
    return `${quantity} × ${item.name[currentLanguage]} — ${item.price * quantity} ${currency()}`;
  });
  if (currentLanguage === 'ru') {
    return `Здравствуйте, Quba Grill! Хочу заказать:\n\n${lines.join('\n')}\n\nИтого: ${cartTotal()} SAR\n\nПожалуйста, подтвердите наличие и детали самовывоза или доставки.`;
  }
  if (currentLanguage === 'en') {
    return `Hello Quba Grill! I would like to order:\n\n${lines.join('\n')}\n\nTotal: ${cartTotal()} SAR\n\nPlease confirm availability and pickup / delivery details.`;
  }
  return `مرحباً قباء غريل! أرغب في طلب:\n\n${lines.join('\n')}\n\nالإجمالي: ${cartTotal()} ر.س\n\nيرجى تأكيد التوفر وتفاصيل الاستلام أو التوصيل.`;
}

function renderMenu() {
  const visibleItems = activeFilter === 'all'
    ? menuItems
    : menuItems.filter(item => item.category === activeFilter);

  menuGrid.innerHTML = visibleItems.map(item => `
    <article class="menu-item" data-item-id="${item.id}">
      <div class="menu-item-main">
        ${item.image ? `<img class="menu-item-photo" src="${item.image}" alt="" width="160" height="160" loading="lazy">` : ''}
        <div class="menu-item-copy">
          <div class="menu-item-title">
            <h3>${item.name[currentLanguage]}</h3>
            ${item.badge ? `<span class="menu-badge">${item.badge[currentLanguage]}</span>` : ''}
          </div>
          <p>${item.description[currentLanguage]}</p>
        </div>
      </div>
      <span class="menu-price">${money(item.price)}</span>
      <button class="add-item" type="button" data-add="${item.id}" aria-label="${ui.addAria[currentLanguage]}: ${item.name[currentLanguage]}">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>
        <span>${ui.add[currentLanguage]}</span>
      </button>
    </article>
  `).join('');
}

function renderCart() {
  const quantity = cartQuantity();
  const total = cartTotal();
  const count = document.querySelector('#cart-count');
  const floatingCart = document.querySelector('#floating-cart');

  count.textContent = quantity;
  count.hidden = quantity === 0;
  floatingCart.hidden = quantity === 0 || cartDialog.open;
  document.querySelector('#floating-count').textContent = quantity;
  document.querySelector('#floating-total').textContent = total;
  document.querySelector('#cart-total').textContent = total;
  cartEmpty.hidden = quantity > 0;
  document.querySelector('#clear-cart').disabled = quantity === 0;

  checkout.classList.toggle('disabled', quantity === 0);
  checkout.setAttribute('aria-disabled', String(quantity === 0));
  checkout.tabIndex = quantity === 0 ? -1 : 0;
  checkout.href = whatsappUrl(quantity > 0 ? orderWhatsappMessage() : generalWhatsappMessage());

  cartItems.innerHTML = [...cart.entries()].map(([id, itemQuantity]) => {
    const item = itemById(id);
    return `
      <article class="cart-item" data-cart-id="${id}">
        <h3>${item.name[currentLanguage]}</h3>
        <span class="cart-item-price">${item.price * itemQuantity} ${currency()}</span>
        <div class="cart-item-actions">
          <div class="quantity-control" aria-label="${item.name[currentLanguage]}">
            <button type="button" data-cart-action="decrease" data-id="${id}" aria-label="${ui.decrease[currentLanguage]}">−</button>
            <span aria-live="polite">${itemQuantity}</span>
            <button type="button" data-cart-action="increase" data-id="${id}" aria-label="${ui.increase[currentLanguage]}">+</button>
          </div>
          <button class="remove-item" type="button" data-cart-action="remove" data-id="${id}">${ui.remove[currentLanguage]}</button>
        </div>
      </article>
    `;
  }).join('');
}

function showToast(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add('show');
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2300);
}

function addItem(id) {
  cart.set(id, (cart.get(id) || 0) + 1);
  renderCart();
  showToast(`${itemById(id).name[currentLanguage]} — ${ui.added[currentLanguage]}`);
}

function updateCartItem(id, action) {
  if (action === 'remove') {
    cart.delete(id);
  } else if (action === 'increase') {
    cart.set(id, cart.get(id) + 1);
  } else if (action === 'decrease') {
    const nextQuantity = cart.get(id) - 1;
    if (nextQuantity <= 0) cart.delete(id);
    else cart.set(id, nextQuantity);
  }
  renderCart();
}

function openCart() {
  if (!cartDialog.open) cartDialog.showModal();
  renderCart();
}

function closeCart() {
  if (cartDialog.open) cartDialog.close();
  renderCart();
}

function openNav() {
  if (!navDialog.open) navDialog.showModal();
}

function closeNav() {
  if (navDialog.open) navDialog.close();
}

function applyLanguage(language) {
  currentLanguage = language;
  const root = document.documentElement;
  root.lang = language;
  root.dir = language === 'ar' ? 'rtl' : 'ltr';
  const titles = {
    en: 'Quba Grill — Charcoal Shawarma',
    ar: 'قباء غريل — شاورما على الفحم',
    ru: 'Quba Grill — шаурма на углях'
  };
  const descriptions = {
    en: 'Quba Grill — charcoal-fired halal shawarma near Quba, Madinah. Explore our menu and order in English, Arabic or Russian.',
    ar: 'قباء غريل — شاورما حلال على الفحم بالقرب من قباء. استكشف القائمة واطلب بالعربية أو الإنجليزية أو الروسية.',
    ru: 'Quba Grill — халяль-шаурма на углях рядом с Кубой в Медине. Меню и заказ на русском, английском и арабском языках.'
  };
  document.title = titles[language];
  document.querySelector('meta[name="description"]').content = descriptions[language];

  document.querySelectorAll('[data-en][data-ar][data-ru]').forEach(element => {
    element.textContent = element.dataset[language];
  });
  document.querySelectorAll('[data-en-aria][data-ar-aria][data-ru-aria]').forEach(element => {
    element.setAttribute('aria-label', element.dataset[`${language}Aria`]);
  });

  document.querySelectorAll('.language-switch button').forEach(button => {
    button.setAttribute('aria-pressed', String(button.id === `lang-${language}`));
  });
  document.querySelectorAll('.js-whatsapp').forEach(link => {
    link.href = whatsappUrl(generalWhatsappMessage());
  });

  renderMenu();
  renderCart();
}

menuGrid.addEventListener('click', event => {
  const button = event.target.closest('[data-add]');
  if (button) addItem(button.dataset.add);
});

document.querySelector('#menu-filters').addEventListener('click', event => {
  const button = event.target.closest('[data-filter]');
  if (!button) return;
  activeFilter = button.dataset.filter;
  document.querySelectorAll('[data-filter]').forEach(filter => {
    filter.setAttribute('aria-pressed', String(filter === button));
  });
  renderMenu();
});

cartItems.addEventListener('click', event => {
  const button = event.target.closest('[data-cart-action]');
  if (button) updateCartItem(button.dataset.id, button.dataset.cartAction);
});

document.querySelector('#lang-en').addEventListener('click', () => applyLanguage('en'));
document.querySelector('#lang-ar').addEventListener('click', () => applyLanguage('ar'));
document.querySelector('#lang-ru').addEventListener('click', () => applyLanguage('ru'));
document.querySelector('#cart-open').addEventListener('click', openCart);
document.querySelector('#review-order').addEventListener('click', openCart);
document.querySelector('#floating-cart').addEventListener('click', openCart);
document.querySelector('#cart-close').addEventListener('click', closeCart);
document.querySelector('#nav-open').addEventListener('click', openNav);
document.querySelector('#nav-close').addEventListener('click', closeNav);

document.querySelectorAll('.mobile-nav a').forEach(link => link.addEventListener('click', closeNav));

document.querySelector('#empty-menu').addEventListener('click', () => {
  closeCart();
  document.querySelector('#menu').scrollIntoView({ behavior: 'smooth' });
});

document.querySelector('#clear-cart').addEventListener('click', () => {
  if (!cart.size) return;
  cart.clear();
  renderCart();
  showToast(ui.cleared[currentLanguage]);
});

checkout.addEventListener('click', event => {
  if (!cart.size) {
    event.preventDefault();
    showToast(ui.emptyMessage[currentLanguage]);
  }
});

[cartDialog, navDialog].forEach(dialog => {
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', renderCart);
});

const header = document.querySelector('.site-header');
const heroImage = document.querySelector('#hero-image');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let scrollTicking = false;

function updateOnScroll() {
  const scrollY = window.scrollY;
  header.classList.toggle('scrolled', scrollY > 20);
  if (!reduceMotion.matches && scrollY < window.innerHeight * 1.2) {
    const progress = Math.min(scrollY / window.innerHeight, 1);
    heroImage.style.transform = `translateY(${progress * 24}px) scale(${1.035 + progress * 0.035})`;
  }
  scrollTicking = false;
}

window.addEventListener('scroll', () => {
  if (!scrollTicking) {
    requestAnimationFrame(updateOnScroll);
    scrollTicking = true;
  }
}, { passive: true });

reduceMotion.addEventListener('change', () => {
  if (reduceMotion.matches) heroImage.style.transform = '';
});

document.querySelector('#year').textContent = new Date().getFullYear();
applyLanguage('en');
updateOnScroll();
