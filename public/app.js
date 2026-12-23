const $=s=>document.querySelector(s), api=async(path,opt={})=>{const r=await fetch('/api'+path,{...opt,headers:{'content-type':'application/json',...(opt.headers||{})}});const d=await r.json().catch(()=>({}));if(!r.ok)throw Object.assign(Error(d.error||'خطا'),d);return d}, esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));let me=null,products=[];
function toast(s){let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.className='toast';document.body.append(t)}t.textContent=s;clearTimeout(t.timer);t.timer=setTimeout(()=>t.remove(),4000)}
function shell(){return `<header class="top"><div class="wrap nav"><a class="brand" href="/">AHBVOLSTAN<small>VPN • PANEL • CONFIG</small></a><div class="actions">${window.avButtons?avButtons():''}${me?.role==='admin'?'':cartButton()}${me?`${me.role==='admin'?'':`<button type="button" class="iconbtn" data-act="orders" aria-label="سفارش‌های من" title="سفارش‌های من">${ico('orders')}</button>`}<button type="button" class="iconbtn" data-act="logout" aria-label="خروج" title="خروج">${ico('logout')}</button>`:`<button type="button" class="iconbtn" data-auth="login" aria-label="ورود" title="ورود">${ico('user')}</button><button type="button" class="iconbtn primary" data-auth="register" aria-label="ثبت‌نام" title="ثبت‌نام">${ico('userplus')}</button>`}</div></div></header>`}
function home(){document.body.innerHTML=`${shell()}<main class="wrap"><a class="btn alt backhome" href="#/">بازگشت به صفحه اصلی</a><section class="hero"><div class="hero-copy"><h1>AHB<span>VOLSTAN</span></h1><h2>یک انتخاب هوشمندانه برای دسترسی آزاد به اینترنت</h2><p>خرید کانفیگ و پنل با کیفیت، قیمت مناسب و پشتیبانی حرفه‌ای</p><div class="trust"><div><b class="medal">${ico('bolt')}</b>سرعت و پایداری</div><div><b class="medal">${ico('headset')}</b>پشتیبانی</div><div><b class="medal">${ico('shield')}</b>پرداخت آسان</div></div><a class="btn" href="#/products">مشاهده محصولات</a></div><img class="hero-img" src="/hero.jpg" alt="AHBVOLSTAN"></section><section class="features"><div class="feature"><b class="medal">${ico('clock')}</b>تحویل سریع</div><div class="feature"><b class="medal">${ico('sliders')}</b>مدیریت آسان</div><div class="feature"><b class="medal">${ico('headset')}</b>پشتیبانی</div><div class="feature"><b class="medal">${ico('server')}</b>سرویس اختصاصی</div><div class="feature"><b class="medal">${ico('gift')}</b>پیشنهاد ویژه</div></section><section id="products"><h2 style="text-align:center">محصولات</h2><div class="products" id="productList"></div></section><section class="subpage" data-view="brands"><h2>برندهای ما</h2><div class="brandgrid"><a class="box brandcard" data-brand="ahbpanel"><b class="medal">${ico('server')}</b><h3>AHBPANEL</h3><p class="muted">پنل‌های حرفه‌ای</p></a><a class="box brandcard" data-brand="vpnstan"><b class="medal">${ico('shield')}</b><h3>VPNSTAN</h3><p class="muted">کانفیگ‌های پایدار</p></a><a class="box brandcard" data-brand="voltnet"><b class="medal">${ico('bolt')}</b><h3>VOLTNET</h3><p class="muted">پنل و کانفیگ</p></a></div></section><section class="subpage" data-view="contact"><h2>تماس با ما</h2><div class="box contactbox"><div id="contactBox"><p class="muted">در حال دریافت اطلاعات…</p></div><button type="button" class="btn" data-support>پیام به پشتیبانی</button></div></section></main><footer class="footer"><nav class="footlinks"><a href="#/products">محصولات</a><a href="#/brands">برندهای ما</a><a href="#/contact">تماس با ما</a></nav><div id="footer">AHBVOLSTAN — فروشگاه مشترک AHBPANEL، VPNSTAN و VOLTNET</div></footer>`;loadProducts();showPage();}
async function loadProducts(){try{products=(await api('/products')).products;const cfg=(await api('/public-settings')).settings;showContact(cfg);const f=$('#footer');if(f)f.innerHTML=`AHBVOLSTAN — فروشگاه مشترک AHBPANEL، VPNSTAN و VOLTNET<br>${contactLinks(cfg).map(l=>`<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.title)}</a>`).join(' · ')}`;$('#productList').innerHTML=products.length?products.map(p=>`<article class="product">${p.image_v?`<img class="pimg" src="${imageUrl(p)}" alt="${esc(p.name)}" loading="lazy">`:''}<h3>${esc(p.name)}</h3><p>${esc(p.description)}</p><div class="price">${Number(p.price).toLocaleString(window.avLocale||'fa-IR')} تومان${p.delivery_type!=='manual'&&p.min_gb===p.max_gb?' · '+p.min_gb+' گیگ':''}</div><button class="btn" data-add="${p.id}">افزودن به سبد</button></article>`).join(''):'<p class="muted">هنوز محصولی اضافه نشده است.</p>'}catch(e){toast(e.message)}}
function modal(html){document.querySelector('.modal-bg')?.remove();document.body.insertAdjacentHTML('beforeend',`<div class="modal-bg"><div class="modal"><button class="close" data-close aria-label="بستن">${ico('close')}</button>${html}</div></div>`)}
function authModal(mode){modal(`<h2>${mode==='register'?'ثبت‌نام':'ورود'} در AHBVOLSTAN</h2><form id="authForm">${mode==='register'?'<input class="field" name="phone" type="tel" dir="ltr" inputmode="tel" autocomplete="tel" placeholder="شماره موبایل" maxlength="20" required><input class="field" name="email" type="email" dir="ltr" autocapitalize="none" autocomplete="email" placeholder="ایمیل" required>':'<input class="field" name="identifier" type="text" dir="ltr" autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="username" placeholder="شماره موبایل یا ایمیل" required>'}<input class="field" name="password" type="password" placeholder="رمز عبور (حداقل ۹ کاراکتر)" required><button class="btn" style="width:100%">${mode==='register'?'ایجاد حساب':'ورود'}</button></form>`);$('#authForm').onsubmit=async e=>{e.preventDefault();let b=Object.fromEntries(new FormData(e.target));try{if(mode==='register')await api('/auth/register',{method:'POST',body:JSON.stringify(b)});await api('/auth/login',{method:'POST',body:JSON.stringify(mode==='register'?{identifier:b.email,password:b.password}:b)});location.reload()}catch(x){toast(x.message)}}}
function dash(){document.body.innerHTML=`${shell()}<main class="wrap dash"><aside class="side"><button class="active" data-tab="overview">نمای کلی</button><button data-tab="products">محصولات</button><button data-tab="panels">اتصال پنل‌ها</button><button data-tab="payments">روش پرداخت</button><button data-tab="users">کاربران</button><button data-tab="receipts">رسیدها و سفارش‌ها</button><button data-tab="tickets">تیکت‌ها<span class="badge" id="ticketBadge" hidden></span></button><button data-tab="brands">برندهای ما</button><button data-tab="contact">پشتیبانی و تماس</button><button id="logout" class="danger">خروج</button></aside><section class="dashmain" id="dashContent"><h2>مدیریت AHBVOLSTAN</h2></section></main>`;document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-tab]').forEach(x=>x.classList.remove('active'));b.classList.add('active');tab(b.dataset.tab)});$('#logout').onclick=async()=>{await api('/auth/logout',{method:'POST'});location.reload()};tab('overview')}
async function tab(t){let c=$('#dashContent');c.innerHTML='<p>در حال دریافت اطلاعات…</p>';try{if(t==='overview'){let s=await api('/admin/summary');c.innerHTML=`<h2>نمای کلی</h2><div class="cards">${[['کاربران',s.users],['سفارش‌ها',s.orders],['در انتظار',s.pending],['رسیدها',s.receipts]].map(x=>`<div class="stat">${x[0]}<strong>${x[1]}</strong></div>`).join('')}</div><div class="box">به پنل مدیریت AHBVOLSTAN خوش آمدید.</div>`}
 if(t==='products'){let d=await api('/admin/products'),panels=(await api('/admin/panels')).panels;c.innerHTML=`<h2>مدیریت محصولات</h2><div class="box"><form id="productForm"><input type="hidden" name="id"><select class="field" name="active"><option value="1">فعال</option><option value="0">غیرفعال</option></select><div class="formgrid"><input class="field" name="name" placeholder="نام محصول" required><input class="field" name="brand" placeholder="برند (AHBPANEL / VPNSTAN / VOLTNET)"><input class="field" name="price" type="number" min="0" placeholder="قیمت به تومان" required><select class="field" name="delivery_type"><option value="manual">تحویل دستی</option><option value="panel">فروش پنل پاسارگاد</option><option value="config">فروش کانفیگ</option></select><select class="field" name="role_id"><option value="3">پنل با نقش Operator</option><option value="2">پنل با نقش ادمین کل (دسترسی بسیار زیاد)</option></select><input class="field" name="days" type="number" min="0" value="30" placeholder="مدت کانفیگ (روز، ۰ = نامحدود)" title="مدت کانفیگ به روز"><input class="field" name="total_gb" type="number" min="1" placeholder="حجم کل (گیگ)"></div><select class="field" name="panel_id"><option value="">بدون اتصال پنل</option>${panels.map(x=>`<option value="${x.id}">${esc(x.name)}</option>`).join('')}</select><div id="inbounds"></div><textarea class="field" name="description" placeholder="توضیحات"></textarea><label class="imgfield">عکس محصول (اختیاری)<input class="field" type="file" name="image" accept="image/png,image/jpeg,image/webp"></label><p class="hint">یا یکی از عکس‌های آماده را انتخاب کنید:</p><div class="presets">${PRESETS.map(([id,name])=>`<button type="button" data-preset="${id}" aria-pressed="false" aria-label="${name}" title="${name}"><img src="/presets/${id}.svg" alt=""><span>${name}</span></button>`).join('')}</div><label class="imgremove"><input type="checkbox" name="remove_image" value="1"> حذف عکس فعلی</label><button class="btn">ذخیره محصول</button></form></div><div class="box"><table class="table"><tr><th>نام</th><th>قیمت</th><th>تحویل</th><th>وضعیت</th><th>عملیات</th></tr>${d.products.map(p=>`<tr><td>${p.image_v?`<img class="thumb" src="${imageUrl(p)}" alt="">`:''}${esc(p.name)}</td><td>${p.price}</td><td>${esc(p.delivery_type)}</td><td>${p.active?'فعال':'غیرفعال'}</td><td><button class="btn" data-edit="${p.id}">ویرایش</button> <button class="btn alt" data-del="${p.id}">حذف</button></td></tr>`).join('')}</table></div>`;const pf=$('#productForm');const sync=async(chosen=[])=>{const t=pf.delivery_type.value,box=$('#inbounds');pf.total_gb.hidden=t==='manual';pf.total_gb.required=t!=='manual';pf.role_id.hidden=t!=='panel';pf.days.hidden=t!=='config';box.textContent='';if(t!=='config'||!pf.panel_id.value)return;box.textContent='در حال دریافت اینباندها…';try{const r=await api('/admin/inbounds?panel_id='+encodeURIComponent(pf.panel_id.value));box.innerHTML='<p>اینباندهای کانفیگ:</p><button type="button" class="btn alt" id="allInb">انتخاب همه</button><br>'+r.inbounds.map(x=>`<label class="tag"><input type="checkbox" name="inb" value="${esc(x)}" ${chosen.includes(x)?'checked':''}> ${esc(x)}</label> `).join('');const all=$('#allInb'),boxes=[...box.querySelectorAll('[name=inb]')],label=()=>all.textContent=boxes.every(x=>x.checked)?'لغو انتخاب همه':'انتخاب همه';all.onclick=()=>{const on=!boxes.every(x=>x.checked);boxes.forEach(x=>x.checked=on);label()};boxes.forEach(x=>x.onchange=label);label()}catch(e){box.textContent=e.message}};pf.delivery_type.onchange=pf.panel_id.onchange=()=>sync();sync();c.querySelectorAll('[data-edit]').forEach(x=>x.onclick=()=>{const p=d.products.find(q=>q.id===x.dataset.edit),f=$('#productForm');for(const k of ['id','panel_id','name','brand','price','delivery_type','description','active','role_id','days'])f.elements[k].value=p[k]??'';f.elements.image.value='';editMode(f,p);f.elements.remove_image.checked=false;f.elements.total_gb.value=p.min_gb===p.max_gb?p.min_gb:'';sync(JSON.parse(p.inbounds||'[]'));f.scrollIntoView()});c.querySelectorAll('[data-del]').forEach(x=>x.onclick=async()=>{if(x.dataset.sure){const r=await api('/admin/products/delete',{method:'POST',body:JSON.stringify({id:x.dataset.del})});toast(r.deactivated?'سفارش دارد؛ غیرفعال شد':'حذف شد');tab('products')}else{x.dataset.sure=1;x.textContent='مطمئنید؟'}});setupImages($('#productForm'));$('#productForm').onsubmit=async e=>{e.preventDefault();let b=Object.fromEntries(new FormData(e.target));b.price=Number(b.price);b.inbounds=new FormData(e.target).getAll('inb');delete b.inb;const photo=e.target.elements.image.files[0]||await presetFile(e.target);delete b.image;if(photo)b.image=await productImage(photo);await api('/admin/products',{method:'POST',body:JSON.stringify(b)});toast('محصول ذخیره شد');tab('products')}}
 if(t==='panels'){let d=await api('/admin/panels');c.innerHTML=`<h2>اتصال پنل‌ها</h2><div class="box"><form id="panelForm"><div class="formgrid"><input class="field" name="name" placeholder="نام اتصال" required><select class="field" name="type"><option value="pasargad">Pasargad</option><option value="xui">3x-ui / Sanaei</option><option value="generic">پنل با API سفارشی</option></select><input class="field" name="base_url" placeholder="آدرس ورود پنل، با مسیر مخفی: https://.../path/" required><input class="field" name="login_url" placeholder="آدرس ورود خریدار (اختیاری)"><input class="field" name="username" placeholder="نام کاربری ادمین پنل" required><input class="field" name="secret" type="password" placeholder="رمز عبور ادمین پنل" required></div><button class="btn">ذخیره اتصال</button></form><p class="hint">اطلاعات محرمانه به‌صورت رمز‌شده در D1 ذخیره می‌شود. ثبت اتصال به‌تنهایی تحویل خودکار را فعال نمی‌کند؛ برای هر نوع پنل باید آداپتور API و مسیر ساخت کاربر/کانفیگ با نسخه پنل شما تنظیم و آزمایش شود.</p></div><div class="box"><table class="table"><tr><th>نام</th><th>نوع</th><th>آدرس</th><th>وضعیت</th><th>عملیات</th></tr>${d.panels.map(p=>`<tr><td>${esc(p.name)}</td><td>${esc(p.type)}</td><td>${esc(p.base_url)}</td><td>${p.enabled?'فعال':'غیرفعال'}</td><td><button class="btn danger" data-delpanel="${p.id}">حذف</button></td></tr>`).join('')}</table></div>`;c.querySelectorAll('[data-delpanel]').forEach(x=>x.onclick=async()=>{if(!x.dataset.sure){x.dataset.sure=1;x.textContent='مطمئنید؟';return}await api('/admin/panels/delete',{method:'POST',body:JSON.stringify({id:x.dataset.delpanel})});toast('پنل حذف شد');tab('panels')});$('#panelForm').onsubmit=async e=>{e.preventDefault();await api('/admin/panels',{method:'POST',body:JSON.stringify(Object.fromEntries(new FormData(e.target)))});toast('اتصال ذخیره شد');tab('panels')}}
 if(t==='payments'){const s=(await api('/admin/settings')).settings,old=s.card_info||'',line=k=>old.match(new RegExp(k+': (.*)'))?.[1]||'';c.innerHTML=`<h2>روش پرداخت</h2><div class="box"><form id="cardForm"><label>شماره کارت (۱۶ رقم)<input class="field" name="num" inputmode="numeric" dir="ltr" placeholder="0000 0000 0000 0000" value="${esc(line('شماره کارت'))}" required></label><label>نام صاحب کارت<input class="field" name="owner" value="${esc(line('به نام'))}" required></label><label>نام بانک (اختیاری)<input class="field" name="bank" value="${esc(line('بانک'))}"></label><button class="btn" style="width:100%">ذخیره کارت</button></form></div><div class="box"><b>آنچه خریدار می‌بیند:</b><p style="white-space:pre-line">${esc(old||'هنوز کارتی ثبت نشده است.')}</p></div>`;const f=$('#cardForm'),digits=v=>v.replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\D/g,'').slice(0,16);f.num.oninput=()=>f.num.value=digits(f.num.value).replace(/(.{4})(?=.)/g,'$1 ');f.onsubmit=async e=>{e.preventDefault();if(digits(f.num.value).length!==16)return toast('شماره کارت باید ۱۶ رقم باشد');await api('/admin/settings',{method:'POST',body:JSON.stringify({card_info:`شماره کارت: ${f.num.value}\nبه نام: ${f.owner.value.trim()}`+(f.bank.value.trim()?`\nبانک: ${f.bank.value.trim()}`:'')})});toast('کارت ذخیره شد');tab('payments')}}
 if(t==='contact'){let d=await api('/admin/settings'),s=d.settings;c.innerHTML=`<h2>${t==='payments'?'روش پرداخت':'پشتیبانی و تماس'}</h2><div class="box"><form id="settingsForm">${t==='payments'?`<p class="hint">روش پرداخت سایت فقط کارت‌به‌کارت است.</p><input class="field" name="card_info" value="${esc(s.card_info)}" placeholder="شماره کارت و نام صاحب حساب" required>`:`<label>آیدی‌های تلگرام پشتیبانی (هر خط یکی)<textarea class="field" name="support_telegram" rows="3" dir="auto" placeholder="پشتیبانی فروش | @sales_id">${esc(s.support_telegram)}</textarea></label><label>لینک‌های پیام مستقیم (هر خط یکی)<textarea class="field" name="support_message" rows="3" dir="auto" placeholder="واتساپ | https://wa.me/989120000000">${esc(s.support_message)}</textarea></label><input class="field" name="contact_email" value="${esc(s.contact_email)}" placeholder="ایمیل تماس با ما"><label>اطلاعاتی که هوش مصنوعی باید بداند<textarea class="field" name="ai_info" rows="6" placeholder="مثلاً: ساعت پاسخ‌گویی، روش اتصال، قوانین بازگشت وجه">${esc(s.ai_info)}</textarea></label>`}<button class="btn">ذخیره تنظیمات</button></form></div>`;$('#settingsForm').onsubmit=async e=>{e.preventDefault();await api('/admin/settings',{method:'POST',body:JSON.stringify(Object.fromEntries(new FormData(e.target)))});toast('تنظیمات ذخیره شد')}}
 if(t==='tickets'){await ticketList(c)}
 if(t==='brands'){await brandsTab(c)}
 if(t==='users'){let d=await api('/admin/users');c.innerHTML=`<h2>کاربران ثبت‌نام‌شده</h2><div class="box"><table class="table"><tr><th>ایمیل</th><th>شماره</th><th>نقش</th><th>وضعیت</th><th>عملیات</th></tr>${d.users.map(u=>`<tr><td>${esc(u.email)}</td><td dir="ltr">${esc(u.phone||'—')}</td><td>${u.role}</td><td>${u.banned?'مسدود':'فعال'}</td><td><button class="btn" data-role="${u.id}" data-next="${u.role==='admin'?'user':'admin'}">${u.role==='admin'?'لغو مدیریت':'فعال‌سازی مدیریت'}</button> <button class="btn ${u.banned?'alt':'danger'}" data-ban="${u.id}" data-to="${u.banned?0:1}">${u.banned?'رفع مسدودی':'مسدود کردن'}</button></td></tr>`).join('')}</table></div>`;c.querySelectorAll('[data-ban]').forEach(b=>b.onclick=async()=>{if(b.dataset.to==='1'&&!b.dataset.sure){b.dataset.sure=1;b.textContent='مطمئنید؟';return}await api('/admin/users/ban',{method:'POST',body:JSON.stringify({id:b.dataset.ban,banned:b.dataset.to==='1'})});toast(b.dataset.to==='1'?'کاربر مسدود شد':'مسدودی برداشته شد');tab('users')});c.querySelectorAll('[data-role]').forEach(b=>b.onclick=async()=>{await api('/admin/users/role',{method:'POST',body:JSON.stringify({id:b.dataset.role,role:b.dataset.next})});tab('users')})}
 if(t==='receipts'){let d=await api('/admin/receipts'),o=await api('/admin/orders');c.innerHTML=`<h2>رسیدها و سفارش‌ها</h2><div class="box"><h3>رسیدهای کارت به کارت</h3><table class="table"><tr><th>ایمیل</th><th>محصول</th><th>مبلغ</th><th>وضعیت</th><th>رسید</th></tr>${d.orders.map(x=>`<tr><td>${esc(x.email)}</td><td>${esc(x.product)}</td><td>${x.amount}</td><td>${esc(x.status)}</td><td><a href="/api/admin/receipt/${x.id}" target="_blank">مشاهده</a></td></tr>`).join('')}</table></div><div class="box"><h3>همه سفارش‌ها</h3><table class="table"><tr><th>ایمیل</th><th>محصول</th><th>مبلغ</th><th>پرداخت</th><th>وضعیت</th><th>تحویل</th></tr>${o.orders.map(x=>`<tr><td>${esc(x.email)}</td><td>${esc(x.product)}${x.volume_gb?` (${x.volume_gb} گیگ)`:''}</td><td>${x.amount}</td><td>${esc(x.payment_method)}</td><td>${esc(x.status)}</td><td>${copyButton(x.delivery)}<textarea class="field" data-text="${x.id}" placeholder="متن تحویل (کانفیگ)">${esc(x.delivery)}</textarea>${[['approved','تایید'],['rejected','رد'],['delivered','تحویل']].map(s=>`<button class="btn" data-id="${x.id}" data-status="${s[0]}">${s[1]}</button>`).join(' ')}</td></tr>`).join('')}</table></div>`;c.querySelectorAll('[data-status]').forEach(x=>x.onclick=async()=>{await api('/admin/orders/status',{method:'POST',body:JSON.stringify({id:x.dataset.id,status:x.dataset.status,delivery:c.querySelector(`[data-text="${x.dataset.id}"]`).value})});tab('receipts')})}
 }catch(e){c.innerHTML=`<div class="box">${esc(e.message)}</div>`}}
window.addEventListener('unhandledrejection',e=>toast(e.reason?.message||'خطا'));
document.addEventListener('click',async e=>{const act=e.target.closest('[data-act]')?.dataset.act;if(act==='logout'){await api('/auth/logout',{method:'POST'});location.reload()}if(act==='orders'){const d=await api('/my-orders');modal(`<h2>سفارش‌های من</h2>${d.orders.map(o=>`<div class="box">${esc(o.product)} · ${o.amount} تومان · ${({pending:'در انتظار رسید',receipt_submitted:'در حال بررسی',approved:'تایید شده',rejected:'رد شده',provisioning:'در حال ساخت',delivered:'تحویل شده'})[o.status]||esc(o.status)}<p style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(o.delivery)}</p>${copyButton(o.delivery)}</div>`).join('')||'<p>سفارشی ندارید.</p>'}`)}if(e.target.closest('[data-auth]'))authModal(e.target.closest('[data-auth]').dataset.auth);if(e.target.closest('[data-close]'))document.querySelector('.modal-bg')?.remove();const add=e.target.closest('[data-add]');if(add&&changeCart(add.dataset.add,1))toast('به سبد اضافه شد');const step=e.target.closest('[data-qty]');if(step){changeCart(step.dataset.qty,Number(step.dataset.by));openCart()}if(e.target.closest('[data-cart]'))openCart();if(e.target.closest('[data-checkout]'))checkout(e.target.closest('[data-checkout]'))});
(async()=>{try{let d=await api('/me');me=d.user;if(me?.role==='admin')dash();else home()}catch{home()}supportButton()})();

new MutationObserver(()=>document.querySelectorAll('.table').forEach(t=>{const h=[...t.querySelectorAll('th')].map(x=>x.textContent);t.querySelectorAll('tr').forEach(r=>[...r.querySelectorAll('td')].forEach((d,i)=>{if(!d.dataset.label)d.dataset.label=h[i]||''}))})).observe(document.documentElement,{childList:true,subtree:true});

/* ===== پشتیبانی و تیکت ===== */
const when=t=>new Date(t).toLocaleString(window.avLocale||'fa-IR',{dateStyle:'short',timeStyle:'short'});
const bubbles=(list,mine)=>list.map(m=>`<div class="msg ${Boolean(m.from_admin)===mine?'me':''}"><p dir="auto">${esc(m.body)}</p><small>${when(m.created_at)}</small></div>`).join('')||'<p class="muted">هنوز پیامی نیست.</p>';
function chatForm(box,load,send){
 box.innerHTML='<div class="msgs"></div><form class="chatform"><textarea class="field" name="text" rows="2" maxlength="1000" placeholder="پیام خود را بنویسید" required></textarea><button class="btn">ارسال</button></form>';
 const list=box.querySelector('.msgs'),form=box.querySelector('form');let last='';
 const refresh=async()=>{const m=await load(),key=JSON.stringify(m);if(key!==last){last=key;list.innerHTML=bubbles(m,box.dataset.side==='admin');list.scrollTop=list.scrollHeight}};
 form.onsubmit=async e=>{e.preventDefault();const b=form.querySelector('button'),text=form.elements.text.value.trim();if(!text||b.disabled)return;b.disabled=true;try{await send(text);form.reset();await refresh()}catch(x){toast(x.message)}finally{b.disabled=false}};
 refresh().catch(x=>toast(x.message));
 const timer=setInterval(()=>{if(!list.isConnected||list.closest('[hidden]'))return clearInterval(timer);if(!document.hidden)refresh().catch(()=>{})},8000);
}
function supportButton(){
 const b=document.createElement('button');b.type='button';b.className='fab';b.setAttribute('aria-label','پشتیبانی');b.innerHTML=ico('chat')+'<span>پشتیبانی</span>';document.body.append(b);
 b.onclick=()=>{
  if(!me){toast('برای پیام به پشتیبانی ابتدا وارد شوید.');return authModal('login')}
  const old=$('.chat');if(old)return old.remove();
  const w=document.createElement('div');w.className='chat';document.body.append(w);supportMenu(w);
 };
 if(me?.role==='admin'){const count=async()=>{const n=(await api('/admin/tickets')).tickets.reduce((s,t)=>s+t.unread,0),x=$('#ticketBadge');if(x){x.textContent=n;x.hidden=!n}};count().catch(()=>{});setInterval(()=>{if(!document.hidden)count().catch(()=>{})},15000)}
}
async function ticketList(c){
 const d=await api('/admin/tickets');
 c.innerHTML=`<h2>تیکت‌ها</h2><div class="box">${d.tickets.map(t=>`<button type="button" class="ticket" data-user="${esc(t.user_id)}" data-email="${esc(t.email)}"><b dir="ltr">${esc(t.email)}</b><span class="tag">${t.unread?'پیام جدید':t.from_admin?'پاسخ داده شده':'در انتظار پاسخ'}</span><span class="preview" dir="auto">${esc(t.body.slice(0,80))}</span></button>`).join('')||'<p class="muted">هنوز تیکتی نرسیده است.</p>'}</div>`;
 c.querySelectorAll('.ticket').forEach(x=>x.onclick=()=>{
  const id=x.dataset.user;
  c.innerHTML=`<h2>تیکت</h2><button type="button" class="btn alt" id="back">بازگشت به تیکت‌ها</button><div class="box"><b dir="ltr">${esc(x.dataset.email)}</b><div class="thread" data-side="admin"></div></div>`;
  $('#back').onclick=()=>tab('tickets');
  chatForm(c.querySelector('.thread'),async()=>{const m=(await api('/admin/tickets/thread?user_id='+encodeURIComponent(id))).messages,badge=$('#ticketBadge');if(badge){const n=(await api('/admin/tickets')).tickets.reduce((s,t)=>s+t.unread,0);badge.textContent=n;badge.hidden=!n}return m},text=>api('/admin/tickets/reply',{method:'POST',body:JSON.stringify({user_id:id,text})}));
 });
}
const aiHistory=[];
function chatPage(w,title,back){
 w.innerHTML=`<div class="chathead">${back?'<button type="button" class="back">بازگشت</button>':''}<b>${title}</b><button type="button" class="close" aria-label="بستن">${ico('close')}</button></div><div class="chatbody"></div>`;
 w.querySelector('.close').onclick=()=>w.remove();
 if(back)w.querySelector('.back').onclick=()=>supportMenu(w);
 return w.querySelector('.chatbody');
}
function supportMenu(w){
 const box=chatPage(w,'پشتیبانی');
 box.innerHTML=`<button type="button" class="btn choice" data-go="human">${ico('user')}<span>پیام مستقیم به پشتیبانی</span></button><button type="button" class="btn alt choice" data-go="ai">${ico('ai')}<span>پرسش از هوش مصنوعی</span></button>`;
 box.querySelector('[data-go=human]').onclick=()=>{
  if(me.role==='admin'){w.remove();return $('[data-tab="tickets"]')?.click()}
  chatForm(chatPage(w,'پیام به پشتیبانی',true),async()=>(await api('/support')).messages,text=>api('/support',{method:'POST',body:JSON.stringify({text})}));
 };
 box.querySelector('[data-go=ai]').onclick=()=>aiChat(w);
}
function aiChat(w){
 const box=chatPage(w,'هوش مصنوعی',true);
 box.innerHTML='<div class="msgs"></div><form class="chatform"><textarea class="field" name="text" rows="2" maxlength="1000" placeholder="سوال خود را بپرسید" required></textarea><button class="btn">ارسال</button></form><p class="hint">پاسخ هوش مصنوعی ممکن است اشتباه باشد.</p>';
 const list=box.querySelector('.msgs'),form=box.querySelector('form'),button=form.querySelector('button');
 const draw=waiting=>{list.innerHTML=(aiHistory.map(m=>`<div class="msg ${m.role==='user'?'me':''}"><p dir="auto">${esc(m.content)}</p></div>`).join('')||'<p class="muted">سلام! چه سوالی دارید؟</p>')+(waiting?'<p class="muted">در حال نوشتن…</p>':'');list.scrollTop=list.scrollHeight};
 draw();
 form.onsubmit=async e=>{e.preventDefault();const text=form.elements.text.value.trim();if(!text||button.disabled)return;button.disabled=true;aiHistory.push({role:'user',content:text});form.reset();draw(true);
  try{const r=await api('/ai',{method:'POST',body:JSON.stringify({messages:aiHistory.slice(-8)})});aiHistory.push({role:'assistant',content:r.answer})}
  catch(x){aiHistory.pop();form.elements.text.value=text;toast(x.message)}
  finally{button.disabled=false;draw()}};
}

/* ===== سبد خرید ===== */
const readCart=()=>{try{const c=JSON.parse(localStorage.getItem('av_cart'));return c&&typeof c==='object'?c:{}}catch{return {}}};
let cart=readCart();
const cartCount=()=>Object.values(cart).reduce((s,n)=>s+n,0),money=n=>Number(n).toLocaleString(window.avLocale||'fa-IR')+' تومان';
function cartButton(){const n=cartCount();return `<button type="button" class="cartbtn" data-cart aria-label="سبد خرید" title="سبد خرید">${ico('cart')}<span class="badge" id="cartBadge" ${n?'':'hidden'}>${n}</span></button>`}
function saveCart(){try{localStorage.setItem('av_cart',JSON.stringify(cart))}catch{}const x=$('#cartBadge');if(x){x.textContent=cartCount();x.hidden=!cartCount()}}
function changeCart(id,by){
 if(by>0&&cartCount()>=10){toast('حداکثر ۱۰ مورد در سبد جا می‌شود.');return false}
 cart[id]=(cart[id]||0)+by;if(cart[id]<1)delete cart[id];saveCart();return true;
}
async function cartLines(){
 products=(await api('/products')).products;
 for(const id in cart)if(!products.some(p=>p.id===id))delete cart[id];
 saveCart();return Object.entries(cart).map(([id,qty])=>({p:products.find(p=>p.id===id),qty}));
}
async function openCart(){
 try{const lines=await cartLines(),total=lines.reduce((s,l)=>s+l.p.price*l.qty,0);
 modal(`<h2>سبد خرید</h2>${lines.length?lines.map(({p,qty})=>`<div class="box cartline"><div><b class="pname">${esc(p.name)}</b><div class="price">${money(p.price*qty)}</div></div><div class="qty"><button type="button" data-qty="${p.id}" data-by="-1" aria-label="کم کردن">−</button><span>${qty.toLocaleString(window.avLocale||'fa-IR')}</span><button type="button" data-qty="${p.id}" data-by="1" aria-label="زیاد کردن">+</button></div></div>`).join('')+`<div class="box cartline"><b>جمع کل:</b><span class="price">${money(total)}</span></div><button type="button" class="btn" style="width:100%" data-checkout>ادامه و پرداخت</button>`:'<p class="muted">سبد خرید خالی است.</p>'}`)}catch(x){toast(x.message)}
}
async function receiptData(f){
 let file=f;
 if(f.type.startsWith('image/')){const img=await createImageBitmap(f),k=Math.min(1,1600/Math.max(img.width,img.height)),cv=document.createElement('canvas');cv.width=img.width*k;cv.height=img.height*k;cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);file=await new Promise(done=>cv.toBlob(done,'image/jpeg',0.8))}
 if(file.size>1500000)throw Error('حجم رسید زیاد است (حداکثر ۱٫۵ مگابایت).');
 const data=await new Promise((resolve,reject)=>{const rd=new FileReader();rd.onload=()=>resolve(rd.result);rd.onerror=reject;rd.readAsDataURL(file)});
 return {mime:file.type,data};
}
let draft=null;
async function checkout(button){
 if(!me){toast('برای پرداخت ابتدا وارد شوید.');return authModal('login')}
 if(button.disabled)return;button.disabled=true;
 try{
  const lines=await cartLines();if(!lines.length)return openCart();
  const key=JSON.stringify(lines.map(l=>[l.p.id,l.qty,l.p.price]));
  if(draft?.key!==key)draft={key,orders:[],card:'',total:lines.reduce((s,l)=>s+l.p.price*l.qty,0)};
  const ids=lines.flatMap(l=>Array(l.qty).fill(l.p.id));
  // اگر وسط کار قطع شد، از همان‌جا ادامه می‌دهد تا سفارش تکراری ساخته نشود
  while(draft.orders.length<ids.length){const r=await api('/order',{method:'POST',body:JSON.stringify({product_id:ids[draft.orders.length]})});draft.orders.push(r.order_id);draft.card=r.card_info}
  modal(`<h2>ارسال رسید کارت به کارت</h2><div class="box cartline"><b>جمع کل:</b><span class="price">${money(draft.total)}</span></div><p style="white-space:pre-line;font-size:17px;line-height:2">${esc(draft.card||'اطلاعات کارت هنوز توسط مدیر ثبت نشده است.')}</p><form id="receiptForm"><input class="field" type="file" name="receipt" accept="image/png,image/jpeg,application/pdf" required><button class="btn">ثبت رسید</button></form>`);
  $('#receiptForm').onsubmit=async ev=>{ev.preventDefault();const f=ev.target.receipt.files[0],send=ev.target.querySelector('button');if(!f||send.disabled)return;send.disabled=true;
   try{const file=await receiptData(f);for(const order_id of draft.orders)await api('/order/receipt',{method:'POST',body:JSON.stringify({order_id,...file})});
    for(const l of lines){cart[l.p.id]-=l.qty;if(!(cart[l.p.id]>0))delete cart[l.p.id]}saveCart();draft=null;document.querySelector('.modal-bg')?.remove();toast('رسید ثبت شد')}
   catch(er){toast(er.message);send.disabled=false}};
 }catch(x){toast(x.message);button.disabled=false}
}

/* ===== عکس محصول ===== */
const imageUrl=p=>`/api/product-image/${encodeURIComponent(p.id)}?v=${p.image_v}`;
// قبل از آپلود، عکس را کوچک می‌کند تا سایت سریع بماند
async function productImage(f){
 const url=URL.createObjectURL(f),img=new Image();
 try{await new Promise((ok,no)=>{img.onload=ok;img.onerror=()=>no(Error('این فایل عکس قابل خواندن نیست.'));img.src=url});
  const k=Math.min(1,1000/Math.max(img.width,img.height)),cv=document.createElement('canvas');cv.width=Math.round(img.width*k);cv.height=Math.round(img.height*k);
  const g=cv.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,cv.width,cv.height);g.drawImage(img,0,0,cv.width,cv.height);
  return {mime:'image/jpeg',data:cv.toDataURL('image/jpeg',0.82)};
 }finally{URL.revokeObjectURL(url)}
}

/* ===== کپی لینک اشتراک ===== */
// لینک ساب یا کانفیگ را از متن تحویل پیدا می‌کند (آدرس ورود پنل لینک ساب نیست)
function subLink(text){
 const lines=String(text||'').split('\n').filter(l=>!l.trim().startsWith('آدرس پنل'));
 return (lines.join('\n').match(/(?:https?|vless|vmess|trojan|ss|hysteria2|hy2):\/\/\S+/i)||[])[0]||'';
}
function copyButton(text){const link=subLink(text);return link?`<button type="button" class="btn copybtn" data-copy="${esc(link)}">${ico('copy')}<span>کپی لینک ساب</span></button>`:''}
async function copyText(text){
 try{await navigator.clipboard.writeText(text);return true}catch{}
 const t=document.createElement('textarea');t.value=text;t.readOnly=true;t.style.cssText='position:fixed;opacity:0';document.body.append(t);t.select();t.setSelectionRange(0,text.length);
 let ok=false;try{ok=document.execCommand('copy')}catch{}t.remove();return ok;
}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-copy]');if(b)toast(await copyText(b.dataset.copy)?'لینک کپی شد':'کپی نشد؛ لینک را دستی انتخاب کنید.')});

/* ===== صفحه‌های جداگانه‌ی محصولات، برندها و تماس ===== */
function showPage(){
 const view=(location.hash.match(/^#\/(products|brands|contact)$/)||[])[1]||'';
 if(view)document.body.dataset.page=view;else delete document.body.dataset.page;
 document.querySelectorAll('.footlinks a').forEach(l=>l.toggleAttribute('aria-current',l.getAttribute('href')==='#/'+view));
}
// آیدی یا لینک را به نشانی امن تبدیل می‌کند؛ اگر معتبر نباشد خالی برمی‌گرداند
function toLink(v){
 v=String(v||'').trim();
 if(/^https?:\/\/\S+$/i.test(v))return v;
 if(/^@?[A-Za-z0-9_]{4,32}$/.test(v))return 'https://t.me/'+v.replace(/^@/,'');
 return /^[\w-]+(\.[\w-]+)+\/\S*$/.test(v)?'https://'+v:'';
}
const lines=v=>String(v||'').split('\n').map(x=>x.trim()).filter(Boolean);
// هر خط: «آیدی یا لینک» یا «عنوان | آیدی یا لینک»
function parseContact(line,fallback){const i=line.lastIndexOf('|');return {title:(i>0&&line.slice(0,i).trim())||fallback,url:toLink(line.slice(i+1))}}
function contactLinks(s){
 const list=[...lines(s.support_telegram).map(l=>parseContact(l,'پشتیبانی تلگرام')),...lines(s.support_message).map(l=>parseContact(l,'پیام مستقیم'))].filter(l=>l.url);
 if(s.contact_email)list.push({title:s.contact_email,url:'mailto:'+s.contact_email});
 return list;
}
function showContact(s){
 document.querySelectorAll('[data-brand]').forEach(card=>{
  const url=toLink(s['brand_'+card.dataset.brand]);
  if(url){card.href=url;card.target='_blank';card.rel='noopener';card.insertAdjacentHTML('beforeend','<span class="btn">ورود به کانال</span>')}
  else{card.tabIndex=0;card.onclick=()=>toast('کانال این برند هنوز ثبت نشده است.')}
 });
 const box=$('#contactBox');if(!box)return;
 box.innerHTML=contactLinks(s).map(l=>`<a class="btn alt" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.title)}</a>`).join('')||'<p class="muted">از دکمه‌ی زیر به پشتیبانی پیام دهید.</p>';
}
async function brandsTab(c){
 const s=(await api('/admin/settings')).settings,brands=['AHBPANEL','VPNSTAN','VOLTNET'];
 c.innerHTML=`<h2>برندهای ما</h2><div class="box"><form id="brandForm"><p class="hint">آیدی یا لینک کانال تلگرام هر برند را بنویسید.</p>${brands.map(n=>`<label>${n}<input class="field" name="brand_${n.toLowerCase()}" dir="ltr" autocapitalize="none" value="${esc(s['brand_'+n.toLowerCase()])}" placeholder="@channel_id"></label>`).join('')}<button class="btn">ذخیره تنظیمات</button></form></div>`;
 $('#brandForm').onsubmit=async e=>{e.preventDefault();const data=Object.fromEntries(new FormData(e.target));
  if(Object.values(data).some(v=>v.trim()&&!toLink(v)))return toast('آیدی یا لینک نامعتبر است.');
  await api('/admin/settings',{method:'POST',body:JSON.stringify(data)});toast('تنظیمات ذخیره شد')};
}
addEventListener('hashchange',()=>{if(!document.querySelector('.subpage'))return;const onPage=location.hash.startsWith('#/'),wasPage=Boolean(document.body.dataset.page);showPage();if(onPage||wasPage){document.querySelector('.modal-bg')?.remove();scrollTo({top:0,behavior:'instant'})}});
document.addEventListener('click',e=>{if(e.target.closest('[data-support]'))document.querySelector('.fab')?.click()});

const PRESETS=[['config','کانفیگ'],['panel','پنل'],['vip','ویژه VIP'],['speed','پرسرعت'],['global','جهانی'],['offer','تخفیف']];
function choosePreset(f,id){f.dataset.preset=id||'';f.querySelectorAll('[data-preset]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.preset===id)))}
function setupImages(f){
 f.querySelectorAll('[data-preset]').forEach(b=>b.onclick=()=>{const id=f.dataset.preset===b.dataset.preset?'':b.dataset.preset;choosePreset(f,id);if(id){f.elements.image.value='';f.elements.remove_image.checked=false}});
 f.elements.image.onchange=()=>{if(f.elements.image.files[0]){choosePreset(f,'');f.elements.remove_image.checked=false}};
 f.elements.remove_image.onchange=()=>{if(f.elements.remove_image.checked){choosePreset(f,'');f.elements.image.value=''}};
}
async function presetFile(f){
 if(!f.dataset.preset)return null;
 const r=await fetch(`/presets/${f.dataset.preset}.svg`);if(!r.ok)throw Error('این فایل عکس قابل خواندن نیست.');
 return new Blob([await r.text()],{type:'image/svg+xml'});
}
// نشان می‌دهد کدام محصول در حال ویرایش است
function editMode(f,p){
 choosePreset(f,'');f.querySelector('.editbar')?.remove();
 f.insertAdjacentHTML('afterbegin',`<div class="editbar">${p.image_v?`<img class="thumb" src="${imageUrl(p)}" alt="">`:''}<b>در حال ویرایش:</b> <span class="pname">${esc(p.name)}</span><button type="button" class="btn alt" data-cancel>انصراف</button></div>`);
 f.querySelector('[data-cancel]').onclick=()=>tab('products');
}
