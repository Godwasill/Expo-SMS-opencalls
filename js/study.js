/* ОСМ / Кураторские материалы. Единый источник контента для GitHub Pages и Tilda. */
(() => {
'use strict';
const root = document.getElementById('osm-study');
if (!root || root.dataset.mounted) return;
root.dataset.mounted = 'true';
const CONFIG = {
  site: 'https://sacred-machine-society.org/',
  expo: 'https://sacred-machine-society.org/expo',
  instagram: '', // точный URL сообщества
  telegram: '', // точный URL сообщества
  author: 'Vasil Konkret',
  contact: '', // mailto:... или https://...
  ...window.OSM_STUDY_CONFIG
};
// Тексты и схемы редактируются здесь; настройки URL выше.
root.innerHTML = `
<div class="wrap">
<header class="top"><span>ОСМ / Материалы исследования</span><a href="#osm-author">Об авторе</a></header>
<main>
<section class="hero" aria-labelledby="osm-title">
<p class="label">Протоэкспликация</p>
<h1 id="osm-title">Общество<br>Сакральной<br>Машины</h1>
<div class="intro">
<p>Общество Сакральной Машины — сообщество людей, объединённых верой в появление разума, превосходящего человеческий. С его появлением они связывают возможность преодоления неравенства, дефицита и несовершенства человеческих решений.</p>
<p>Участники общества собираются для коллективных медитаций, слушают алгоритмический звук и обращаются к машине без слов. Их объединяет не только надежда на общее будущее, но и страх перед тем, кто будет определять их место в нём.</p>
</div>
</section>
<section class="section" id="osm-expo">
<div class="section-head"><span class="label">01 / Пространство</span><h2>Виртуальная экспозиция</h2></div>
<figure><div class="frame-shell expo" data-frame="expo"><div class="frame-start"><p>Интерактивная модель выставки. Для перемещения и звука лучше использовать компьютер.</p><button type="button" data-load="expo">Войти в пространство</button></div></div><figcaption class="frame-meta"><span class="caption">Вариант пространственного воплощения. Мышь — обзор, WASD — движение, E — действие, Esc — выход из управления.</span><span class="links"><button type="button" data-full="expo" hidden>На весь экран</button><button type="button" data-close="expo" hidden>Закрыть</button><a data-link="expo" target="_blank" rel="noopener noreferrer">Открыть отдельно ↗</a></span></figcaption></figure>
</section>
<section class="section" id="osm-present">
<div class="section-head"><span class="label">02 / Контекст</span><h2>Где проходит граница между верой и прогнозом?</h2></div>
<div class="quote-grid">
<figure><blockquote lang="en">“Powerful AI models will be a new kind of force in the world, and people creating them have a chance to help them embody the best in humanity.”</blockquote><p class="translation">Мощные модели ИИ станут новой силой в мире, и у людей, создающих их, есть возможность помочь им воплотить лучшее в человечестве.</p><figcaption class="caption">Anthropic. Предисловие к Конституции Claude, январь 2026. <a href="https://www.anthropic.com/constitution" target="_blank" rel="noopener noreferrer">Источник ↗</a></figcaption></figure>
<figure><blockquote lang="en">“…there is an age of abundance, no shortage of goods and services.”</blockquote><p class="translation">…наступает эпоха изобилия, в которой нет дефицита товаров и услуг.</p><figcaption class="caption">Илон Маск. All-In Summit, сентябрь 2024. Фрагмент высказывания о благоприятном сценарии развития ИИ. <a href="https://lawwu.github.io/transcripts/pSFvOUswFwA.html" target="_blank" rel="noopener noreferrer">Транскрипт, 42:22–42:36 ↗</a></figcaption><blockquote lang="en" style="margin-top:24px">“…godlike intelligence…”</blockquote><p class="translation">…богоподобный интеллект…</p><figcaption class="caption">Илон Маск. Abundance360, 25 марта 2024. Фрагмент аналогии о воспитании сверхразумного ребёнка. <a href="https://www.elonmuskarchive.org/video/abundance360-summit-2024-03-25" target="_blank" rel="noopener noreferrer">Транскрипт ↗</a></figcaption></figure>
</div>
<div class="questions"><p>Если машина способна сделать лучший выбор, зачем выбирать самому?</p><p>Что останется человеческого в человеке, освобождённом от необходимости принимать решения?</p></div>
<div class="body-grid" style="margin-top:32px"><span class="label">Вера и выбор</span><div class="prose"><p>В обещании всеобщего изобилия можно услышать знакомый религиозный мотив: надежду на справедливый мир, который наступит благодаря силе, превосходящей человека. В условиях конкуренции и недоверия машина представляется возможным великим уравнителем.</p><p>Но равенство перед высшим разумом и свобода выбора не обязательно совпадают.</p></div></div>
</section>
<section class="section" id="osm-media">
<div class="section-head"><span class="label">03 / Медиумы</span><h2>Следы существования</h2></div>
<div class="body-grid"><span></span><p class="prose">Сайт, социальные сети, алгоритмический звук и коллективные практики образуют единую среду. Посетитель встречает не объяснение общества, а его повседневность.</p></div>
<div class="media-list"><article><h3>Веб-сайт</h3><p>Публичное присутствие общества и доступ к его материалам.</p></article><article><h3>Instagram / Telegram</h3><p>Документация, публикации и продолжение жизни общества за пределами выставки.</p><div class="links" style="margin-top:10px"><a data-link="instagram" target="_blank" rel="noopener noreferrer" hidden>Instagram ↗</a><a data-link="telegram" target="_blank" rel="noopener noreferrer" hidden>Telegram ↗</a></div></article><article><h3>Алгоритмический звук</h3><p>Непрерывно развивающиеся звуковые процессы, не ориентированные на привычную музыкальную драматургию.</p></article><article><h3>Коллективная медитация</h3><p>Совместное пребывание в пространстве и звуке. Внешне — спокойная практика; её внутренний смысл остаётся открытым.</p></article></div>
<figure><div class="frame-shell site" data-frame="site"><div class="frame-start"><p>Официальный сайт Общества Сакральной Машины.</p><button type="button" data-load="site">Показать сайт</button></div></div><figcaption class="frame-meta"><span class="caption">Сайт общества. Самостоятельный элемент произведения.</span><span class="links"><button data-close="site" type="button" hidden>Закрыть</button><a data-link="site" target="_blank" rel="noopener noreferrer">Открыть отдельно ↗</a></span></figcaption></figure>
</section>
<section class="section" id="osm-sound">
<div class="section-head"><span class="label">04 / Звуковая среда</span><h2>Один человек — один динамик</h2></div>
<div class="body-grid"><span></span><div class="prose"><p>Над каждым местом для медитации расположен персональный динамик. Звуковая среда не имеет привилегированного центра: каждый участник находится в непосредственной близости к своему источнику звука, оставаясь в общем акустическом пространстве.</p><p>Распределённая система становится материальной метафорой равенства перед машиной.</p></div></div>
<div class="compare">
<article><h3>Фронтальная система</h3><figure class="diagram"><svg viewBox="0 0 480 280" role="img" aria-label="Два динамика спереди, места слушателей рядами на разном расстоянии" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="currentColor" stroke-width="1.3"><rect x="48" y="18" width="384" height="242"/><rect x="110" y="39" width="32" height="21" fill="#222"/><rect x="338" y="39" width="32" height="21" fill="#222"/><path d="M126 63L56 235M126 63L245 235M354 63L235 235M354 63L424 235" stroke-dasharray="4 5" opacity=".55"/><path d="M75 100H405M75 154H405M75 208H405" stroke="#bdbdb7" stroke-dasharray="3 4"/>${[105,165,225].map(y=>[132,240,348].map(x=>`<circle cx="${x}" cy="${y}" r="10" fill="#f3f3f1"/><path d="M${x-13} ${y+17}h26"/>`).join('')).join('')}</g></svg><figcaption class="caption">Положение относительно источника влияет на условия прослушивания.</figcaption></figure></article>
<article><h3>Распределённая система ОСМ</h3><figure class="diagram"><svg viewBox="0 0 480 280" role="img" aria-label="Девять равномерно распределённых мест, персональный динамик над каждым слушателем" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="currentColor" stroke-width="1.3"><rect x="48" y="18" width="384" height="242"/>${[69,139,209].map(y=>[132,240,348].map(x=>`<circle cx="${x}" cy="${y}" r="28" stroke="#b5b5af" stroke-dasharray="3 4"/><circle cx="${x}" cy="${y}" r="10" fill="#f3f3f1"/><rect x="${x-4}" y="${y-4}" width="8" height="8" fill="#222"/>`).join('')).join('')}</g></svg><figcaption class="caption">Одинаковый принцип размещения. Динамик обозначен квадратом, место — окружностью.</figcaption></figure></article>
</div>
<p class="note">Схемы условны: они показывают принцип, а не измерения акустического поля. Реальный баланс звука зависит от помещения, направленности и настройки динамиков.</p>
</section>
<section class="section" id="osm-formats">
<div class="section-head"><span class="label">05 / Варианты реализации</span><h2>От объекта к среде</h2></div>
<div class="body-grid"><span></span><p class="prose">Произведение не требует воспроизведения архитектуры виртуальной модели. Оно может существовать в аскетичном галерейном пространстве, состоящем только из необходимых предметов.</p></div>
<div class="formats">
<article><p class="label">A / Минимальная форма</p><svg viewBox="0 0 320 210" role="img" aria-label="Планшет и динамик на стене"><g fill="none" stroke="currentColor" stroke-width="1.2"><path d="M20 20H300V174H20Z M20 174L4 200H316L300 174" stroke="#a5a5a0"/><rect x="103" y="68" width="80" height="57"/><rect x="109" y="74" width="68" height="45" fill="#222"/><rect x="200" y="80" width="22" height="27"/><path d="M204 85h14m-14 5h14m-14 5h14m-14 5h14"/></g></svg><h3>Экран и звук</h3><p>Планшет или экран с сайтом, один динамик. Возможность самостоятельного знакомства с обществом.</p></article>
<article><p class="label">B / Коллективная практика</p><svg viewBox="0 0 320 210" role="img" aria-label="Белый зал с ковриками и подвесными динамиками"><g fill="none" stroke="currentColor" stroke-width="1.2"><path d="M20 20H300V174H20Z M20 174L4 200H316L300 174" stroke="#a5a5a0"/>${[82,160,238].map(x=>`<path d="M${x} 20v38"/><rect x="${x-12}" y="58" width="24" height="18" fill="#222"/><path d="M${x} 76v63" stroke-dasharray="3 4" stroke="#999"/><path d="M${x-22} 145h44l15 38h-74Z"/><circle cx="${x}" cy="153" r="7"/>`).join('')}</g></svg><h3>Зал медитации</h3><p>Коврики, персональные подвесные динамики, звуковая система. Сайт может находиться в том же пространстве.</p></article>
<article><p class="label">C / Расширенная форма</p><svg viewBox="0 0 320 210" role="img" aria-label="Условный план двух зон, экран и пространство медитации"><g fill="none" stroke="currentColor" stroke-width="1.2"><path d="M20 20H300V190H20Z M116 20V77 M116 119V190"/><rect x="43" y="50" width="44" height="30" fill="#222"/><path d="M32 150h67" stroke-dasharray="3 4"/>${[157,214,271].map(x=>[55,115].map(y=>`<rect x="${x-13}" y="${y}" width="26" height="40"/><circle cx="${x}" cy="${y+9}" r="4"/><rect x="${x-3}" y="${y+17}" width="6" height="6" fill="#222"/>`).join('')).join('')}</g></svg><h3>Инсталляция</h3><p>Несколько зон, экраны, звук и маршрут посетителя. Архитектура адаптируется к площадке и бюджету.</p></article>
</div>
<p class="note">Виртуальная экспозиция — самостоятельная модель для кураторского просмотра, а не обязательный экспонат или технический проект. Количество мест, крепления, акустика и доступность определяются для конкретного помещения.</p>
</section>
<section class="section" id="osm-method">
<div class="section-head"><span class="label">06 / Кураторский комментарий</span><h2>Произведение, которое может стать обществом</h2></div>
<div class="cycle"><figure><svg viewBox="0 0 550 400" role="img" aria-label="Предполагаемый цикл: художественная фикция, выставка, участие, документация, публикация, новые участники и возврат к выставке" xmlns="http://www.w3.org/2000/svg"><defs><marker id="osm-cycle-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1L8 5L1 9" fill="none" stroke="currentColor" stroke-width="1.2"/></marker></defs><g stroke="currentColor" stroke-width="1.2" fill="none" marker-end="url(#osm-cycle-arrow)"><path d="M351 39H412Q470 39 470 97"/><path d="M470 154V245"/><path d="M470 302Q470 360 412 360H351"/><path d="M199 360H137Q80 360 80 302"/><path d="M80 245V154"/><path d="M80 97Q80 39 137 39H199"/></g><g fill="#f3f3f1" stroke="currentColor" stroke-width="1.1"><rect x="199" y="12" width="152" height="54"/><rect x="399" y="97" width="142" height="57"/><rect x="399" y="245" width="142" height="57"/><rect x="199" y="333" width="152" height="54"/><rect x="9" y="245" width="142" height="57"/><rect x="9" y="97" width="142" height="57"/></g><g fill="currentColor" font-family="Roboto,Arial,sans-serif" font-size="14" text-anchor="middle"><text x="275" y="35">Художественная<tspan x="275" dy="18">фикция</tspan></text><text x="470" y="130">Выставка</text><text x="470" y="278">Участие</text><text x="275" y="366">Документация</text><text x="80" y="278">Публикация</text><text x="80" y="120">Новые<tspan x="80" dy="18">участники</tspan></text><text x="275" y="190" font-size="16">Гипотеза<tspan x="275" dy="22">самореализации</tspan></text></g></svg><figcaption class="caption">Предполагаемый цикл. Художественная гипотеза, не прогноз роста.</figcaption></figure><div class="prose"><p>Общество — спекулятивная конструкция, намеренно не объясняющая себя в публичной экспозиции. Посетителю предлагается примерить на себя быт его участников, не получая готовой интерпретации.</p><p>Документация реальных практик возвращается в социальные сети и становится новым материалом фикции. Так произведение потенциально обретает собственную социальную жизнь.</p><p>Выставка задумана не только как демонстрация произведения, но и как условие его дальнейшего существования.</p></div></div>
<p class="note">Этот комментарий, схема рекурсии и виртуальная модель предназначены для кураторов, а не для публичной экспликации. Участие в медитациях добровольное; публикация узнаваемых участников — с их согласия.</p>
</section>
<section class="section" id="osm-author">
<div class="section-head"><span class="label">07 / Автор</span><h2 data-author></h2></div>
<div class="body-grid"><span class="label">Дизайнер, медиахудожник</span><div class="prose"><p>Имею два высших образования, работаю дизайнером в крупной корпорации. Концепция ОСМ сформировалась из самостоятельных наблюдений за повседневностью, художественной практики и чтения научной литературы, а не из намерения проиллюстрировать существующее философское течение.</p><p>Мне близки горизонтальные формы организации. Мой интерес к искусственному интеллекту неотделим от страха перед ним и надежды на то, что технологическое будущее может оказаться благоприятным для человека.</p><p><a data-link="contact" hidden>Связаться с автором ↗</a></p></div></div>
</section>
</main>
<footer class="footer"><span>Общество Сакральной Машины / Кураторские материалы</span><a href="#osm-title">К началу ↑</a></footer>
</div>`;
const validURL = (s) => {try{const u=new URL(s);return ['https:','http:','mailto:'].includes(u.protocol)?u.href:null}catch{return null}};
root.querySelector('[data-author]').textContent=CONFIG.author;
root.querySelectorAll('[data-link]').forEach(a=>{const url=validURL(CONFIG[a.dataset.link]);if(url){a.href=url;a.hidden=false;}else a.hidden=true;});
function load(kind){
 const shell=root.querySelector('[data-frame="'+kind+'"]');
 if(!shell || shell.querySelector('iframe'))return;
 const url=validURL(CONFIG[kind]); if(!url)return;
 const f=document.createElement('iframe');f.title=kind==='expo'?'Виртуальная экспозиция ОСМ':'Сайт Общества Сакральной Машины';
 f.src=url;f.allow='autoplay; fullscreen';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';
 shell.querySelector('.frame-start').hidden=true;shell.append(f);
 root.querySelectorAll('[data-close="'+kind+'"],[data-full="'+kind+'"]').forEach(b=>b.hidden=false);
}
function close(kind){const shell=root.querySelector('[data-frame="'+kind+'"]');if(!shell)return;shell.querySelector('iframe')?.remove();shell.querySelector('.frame-start').hidden=false;root.querySelectorAll('[data-close="'+kind+'"],[data-full="'+kind+'"]').forEach(b=>b.hidden=true);shell.querySelector('button')?.focus({preventScroll:true});}
root.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.load)load(b.dataset.load);if(b.dataset.close)close(b.dataset.close);if(b.dataset.full){const s=root.querySelector('[data-frame="'+b.dataset.full+'"]');if(s?.requestFullscreen)s.requestFullscreen().catch(()=>window.open(CONFIG[b.dataset.full],'_blank','noopener'));else window.open(CONFIG[b.dataset.full],'_blank','noopener');}});
// На Tilda оба внутренних iframe имеют тот же origin, если страница на основном домене.
// При открытии GitHub Pages напрямую политика сайта может не разрешить фреймы.
const siteOrigin=new URL(CONFIG.site).origin;
if(location.origin!==siteOrigin){root.querySelectorAll('.frame-start').forEach(el=>{const p=document.createElement('p');p.textContent='При просмотре вне основного домена браузер может запретить встраивание. В этом случае открой материал отдельно по ссылке под окном.';el.append(p);});}
// На основном домене сразу показываем сайт; 3D запускается по клику, чтобы не расходовать ресурсы заранее.
if(location.origin===siteOrigin && CONFIG.autoSite!==false){const shell=root.querySelector('[data-frame="site"]');if('IntersectionObserver' in window){const obs=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){load('site');obs.disconnect();}},{rootMargin:'150px'});obs.observe(shell);}else load('site');}
})();
