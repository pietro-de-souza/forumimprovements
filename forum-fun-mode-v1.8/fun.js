(()=>{
'use strict';
if(window.__forumFunMode)return;window.__forumFunMode=true;
const defaults={mode:'off',country:'',countryOn:false,confetti:false,stickers:true,sparkles:true,intensity:55};
const countries={DE:['Germany','🇩🇪','🦊','🌲','🥨','#111111','#dd0000','#ffce00'],JP:['Japan','🇯🇵','🦊','🌸','🍣','#bc002d','#ffffff','#bc002d'],BR:['Brazil','🇧🇷','🦜','🌴','🥭','#009b3a','#ffdf00','#002776'],NL:['Netherlands','🇳🇱','🦆','🌷','🧀','#ae1c28','#ffffff','#21468b'],FR:['France','🇫🇷','🦌','🌻','🥐','#0055a4','#ffffff','#ef4135'],GB:['United Kingdom','🇬🇧','🦊','🌹','🫖','#012169','#ffffff','#c8102e'],US:['United States','🇺🇸','🦅','🌵','🍔','#b22234','#ffffff','#3c3b6e'],IT:['Italy','🇮🇹','🐺','🌿','🍕','#009246','#ffffff','#ce2b37'],ES:['Spain','🇪🇸','🐂','🌻','🥘','#aa151b','#f1bf00','#aa151b'],PT:['Portugal','🇵🇹','🐓','🌳','🥮','#006600','#ff0000','#ffcc00'],CH:['Switzerland','🇨🇭','🦌','🌼','🧀','#da291c','#ffffff','#da291c'],SE:['Sweden','🇸🇪','🫎','🌲','🧇','#006aa7','#fecc00','#006aa7'],DK:['Denmark','🇩🇰','🦢','🌾','🥐','#c60c30','#ffffff','#c60c30'],AR:['Argentina','🇦🇷','🦙','🌺','🥟','#74acdf','#ffffff','#f6b40e'],PL:['Poland','🇵🇱','🦬','🌲','🥟','#ffffff','#dc143c','#dc143c'],CZ:['Czechia','🇨🇿','🦌','🌳','🥟','#ffffff','#d7141a','#11457e'],BE:['Belgium','🇧🇪','🦌','🌷','🧇','#111111','#f2c500','#ef3340'],NO:['Norway','🇳🇴','🫎','🌲','🐟','#ba0c2f','#ffffff','#00205b'],FI:['Finland','🇫🇮','🦌','🌲','🫐','#ffffff','#003580','#003580'],KR:['South Korea','🇰🇷','🐯','🌺','🍜','#ffffff','#cd2e3a','#0047a0'],VN:['Vietnam','🇻🇳','🐃','🌺','🍜','#da251d','#ffcd00','#da251d'],CA:['Canada','🇨🇦','🦫','🍁','🍁','#ff0000','#ffffff','#ff0000'],AU:['Australia','🇦🇺','🦘','🌿','🥧','#012169','#ffffff','#e4002b'],IN:['India','🇮🇳','🐅','🪷','🍛','#ff9933','#ffffff','#138808'],LY:['Libya','🇱🇾','🐪','🌴','🍲','#e70013','#000000','#239e46'],CO:['Colombia','🇨🇴','🦜','🌺','🫓','#fcd116','#003893','#ce1126'],TW:['Taiwan','🇹🇼','🐻','🌸','🧋','#fe0000','#000095','#ffffff'],MX:['Mexico','🇲🇽','🦅','🌵','🌮','#006847','#ffffff','#ce1126'],PE:['Peru','🇵🇪','🦙','🌺','🥔','#d91023','#ffffff','#d91023'],CL:['Chile','🇨🇱','🦙','🌵','🥟','#0039a6','#ffffff','#d52b1e'],UY:['Uruguay','🇺🇾','🦦','🌻','🧉','#ffffff','#0038a8','#f9c846'],EC:['Ecuador','🇪🇨','🦜','🌺','🍌','#ffdd00','#034ea2','#ed1c24'],VE:['Venezuela','🇻🇪','🦜','🌴','🫓','#ffcc00','#00247d','#cf142b'],BO:['Bolivia','🇧🇴','🦙','🌿','🥔','#d52b1e','#f9e300','#007934'],PY:['Paraguay','🇵🇾','🦜','🌺','🧉','#d52b1e','#ffffff','#0038a8'],ZA:['South Africa','🇿🇦','🦁','🌺','🍖','#007749','#ffb612','#de3831'],EG:['Egypt','🇪🇬','🐪','🌴','🧆','#ce1126','#ffffff','#000000'],MA:['Morocco','🇲🇦','🐪','🌵','🍲','#c1272d','#006233','#c1272d'],TN:['Tunisia','🇹🇳','🦩','🌴','🥘','#e70013','#ffffff','#e70013'],NG:['Nigeria','🇳🇬','🦅','🌴','🍚','#008753','#ffffff','#008753'],KE:['Kenya','🇰🇪','🦁','🌺','🥘','#000000','#bb0000','#006600'],GH:['Ghana','🇬🇭','🦋','🌴','🍚','#ce1126','#fcd116','#006b3f'],ET:['Ethiopia','🇪🇹','🦁','🌼','☕','#078930','#fcdd09','#da121a'],TR:['Türkiye','🇹🇷','🐈','🌷','🥙','#e30a17','#ffffff','#e30a17'],GR:['Greece','🇬🇷','🐢','🫒','🥙','#0d5eaf','#ffffff','#0d5eaf'],IE:['Ireland','🇮🇪','🦌','☘️','🥔','#169b62','#ffffff','#ff883e'],IS:['Iceland','🇮🇸','🐑','🌋','🐟','#02529c','#ffffff','#dc1e35'],AT:['Austria','🇦🇹','🦌','🌲','🥨','#ed2939','#ffffff','#ed2939'],HU:['Hungary','🇭🇺','🦌','🌷','🥘','#ce2939','#ffffff','#477050'],RO:['Romania','🇷🇴','🐻','🌲','🥘','#002b7f','#fcd116','#ce1126'],UA:['Ukraine','🇺🇦','🦊','🌻','🥟','#0057b7','#ffd700','#ffd700'],CN:['China','🇨🇳','🐼','🎋','🥟','#de2910','#ffde00','#de2910'],TH:['Thailand','🇹🇭','🐘','🌺','🍜','#a51931','#f4f5f8','#2d2a4a'],ID:['Indonesia','🇮🇩','🦧','🌺','🍚','#ff0000','#ffffff','#ff0000'],MY:['Malaysia','🇲🇾','🐯','🌺','🍜','#cc0001','#ffffff','#010066'],PH:['Philippines','🇵🇭','🦅','🌺','🥭','#0038a8','#ce1126','#fcd116'],SG:['Singapore','🇸🇬','🦦','🌺','🍜','#ef3340','#ffffff','#ef3340'],NZ:['New Zealand','🇳🇿','🥝','🌿','🥧','#00247d','#ffffff','#cc142b'],PK:['Pakistan','🇵🇰','🦌','🌿','🍛','#01411c','#ffffff','#01411c'],BD:['Bangladesh','🇧🇩','🐅','🌺','🍚','#006a4e','#f42a41','#006a4e'],LK:['Sri Lanka','🇱🇰','🐘','🌺','🍛','#8d153a','#ffbe29','#00534e'],NP:['Nepal','🇳🇵','🦏','🌺','🥟','#003893','#dc143c','#ffffff'],IL:['Israel','🇮🇱','🦌','🌿','🧆','#0038b8','#ffffff','#0038b8'],JO:['Jordan','🇯🇴','🐪','🌹','🧆','#007a3d','#ffffff','#ce1126'],AE:['United Arab Emirates','🇦🇪','🐪','🌴','☕','#00732f','#ffffff','#ff0000'],SA:['Saudi Arabia','🇸🇦','🐪','🌴','☕','#006c35','#ffffff','#006c35'],QA:['Qatar','🇶🇦','🐪','🌴','☕','#8a1538','#ffffff','#8a1538']};
// Localize only the homepage welcome heading; keep the student's name intact.
const greetings={"DE": "Willkommen", "JP": "ようこそ", "BR": "Boas-vindas", "NL": "Welkom", "FR": "Bienvenue", "GB": "Welcome", "US": "Welcome", "IT": "Benvenuto", "ES": "Bienvenido", "PT": "Bem-vindo", "CH": "Willkommen", "SE": "Välkommen", "DK": "Velkommen", "AR": "Bienvenido", "PL": "Witamy", "CZ": "Vítejte", "BE": "Bienvenue", "NO": "Velkommen", "FI": "Tervetuloa", "KR": "환영합니다", "VN": "Chào mừng", "CA": "Welcome", "AU": "Welcome", "IN": "स्वागत है", "LY": "أهلًا وسهلًا", "CO": "Bienvenido", "TW": "歡迎", "MX": "Bienvenido", "PE": "Bienvenido", "CL": "Bienvenido", "UY": "Bienvenido", "EC": "Bienvenido", "VE": "Bienvenido", "BO": "Bienvenido", "PY": "Bienvenido", "ZA": "Welcome", "EG": "أهلًا وسهلًا", "MA": "مرحبًا", "TN": "مرحبًا", "NG": "Welcome", "KE": "Karibu", "GH": "Akwaaba", "ET": "እንኳን ደህና መጡ", "TR": "Hoş geldiniz", "GR": "Καλώς ήρθατε", "IE": "Fáilte", "IS": "Velkomin", "AT": "Willkommen", "HU": "Üdvözöljük", "RO": "Bine ai venit", "UA": "Ласкаво просимо", "CN": "欢迎", "TH": "ยินดีต้อนรับ", "ID": "Selamat datang", "MY": "Selamat datang", "PH": "Maligayang pagdating", "SG": "Welcome", "NZ": "Welcome", "PK": "خوش آمدید", "BD": "স্বাগতম", "LK": "ආයුබෝවන්", "NP": "स्वागत छ", "IL": "ברוכים הבאים", "JO": "أهلًا وسهلًا", "AE": "أهلًا وسهلًا", "SA": "أهلًا وسهلًا", "QA": "أهلًا وسهلًا"};
function localizeWelcome(){
  document.querySelectorAll('.dashboard-subheader-view h1').forEach(heading=>{
    const current=heading.textContent||'';
    if(!heading.dataset.ffmOriginalWelcome && /^Welcome\b/i.test(current.trim()))heading.dataset.ffmOriginalWelcome=current;
    const original=heading.dataset.ffmOriginalWelcome;
    if(!original)return;
    if(settings.mode!=='country'||!greetings[settings.country]){
      if(heading.textContent!==original)heading.textContent=original;
      return;
    }
    const translated=greetings[settings.country];
    const updated=original.replace(/^\s*Welcome\b/i,translated);
    if(heading.textContent!==updated)heading.textContent=updated;
  });
}
let settings={...defaults},timer=null,particles=null,ui,button,style,decor,navObserver,openedAtUrl=null,countryToastKey=null,countryToastTimer=null;
const css=`
#ffm-panel[hidden]{display:none!important}
#ffm-sidebar-item .ffm-nav-icon{width:24px;flex:none;display:inline-flex;align-items:center;justify-content:center;font-size:17px;margin-right:7px}
#ffm-sidebar-item.ffm-selected>a{background:rgba(140,100,230,.13)!important;border-left:3px solid #8655d9!important}

#ffm-launch{position:fixed!important;right:18px!important;bottom:18px!important;z-index:2147483645!important;background:#17142f!important;color:white!important;border:1px solid #c5b7ff!important;border-radius:40px!important;box-shadow:0 8px 28px #0004!important;padding:11px 17px!important;cursor:pointer!important;font:600 14px system-ui!important}
#ffm-panel{position:fixed!important;left:50%!important;top:50%!important;transform:translate(-50%,-50%)!important;width:min(650px,calc(100vw - 36px))!important;max-height:calc(100vh - 48px)!important;overflow:auto!important;z-index:2147483646!important;background:#fff!important;color:#222!important;border:1px solid #d9d6e5!important;border-radius:17px!important;box-shadow:0 12px 45px #0005!important;padding:26px!important;font:14px system-ui!important;line-height:1.4!important;box-sizing:border-box!important}
#ffm-panel *{box-sizing:border-box!important;font-family:system-ui!important}#ffm-panel h2{font-size:18px!important;margin:0!important;color:#201b32!important}#ffm-panel label{display:block!important;font-size:12px!important;font-weight:650!important;margin:12px 0 5px!important;color:#454056!important}#ffm-panel select,#ffm-panel input[type=range]{width:100%!important}#ffm-panel select{background:white!important;color:#222!important;border:1px solid #bbb!important;border-radius:8px!important;padding:8px!important}#ffm-panel button{border:0!important;border-radius:8px!important;padding:8px 11px!important;background:#4338ca!important;color:white!important;cursor:pointer!important;font-weight:650!important}#ffm-panel button.secondary{background:#f0edf8!important;color:#28223f!important}#ffm-panel .ffm-row{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:8px!important}#ffm-panel .ffm-check{display:flex!important;align-items:center!important;gap:8px!important;font-size:13px!important;margin-top:11px!important}#ffm-panel .ffm-check input{accent-color:#6d28d9!important}#ffm-panel small{color:#686278!important;display:block!important;margin-top:7px!important}#ffm-panel .ffm-note{background:#f6f3ff!important;border-radius:9px!important;padding:10px!important;margin-top:10px!important}#ffm-decor{position:fixed!important;left:0!important;right:0!important;top:0!important;z-index:2147483600!important;pointer-events:none!important;overflow:hidden!important;height:100vh!important}#ffm-decor .ffm-banner{position:absolute!important;top:0!important;left:0!important;right:0!important;min-height:7px!important}#ffm-decor .ffm-country{position:absolute!important;top:16px!important;right:16px!important;padding:7px 12px!important;border-radius:24px!important;background:#fffffff0!important;box-shadow:0 4px 20px #0002!important;font:600 13px system-ui!important;color:#1c1c1c!important}#ffm-decor .ffm-stickers{position:absolute!important;bottom:18px!important;left:18px!important;display:flex!important;gap:8px!important;font-size:27px!important;filter:drop-shadow(0 2px 3px #0004)!important}#ffm-decor .ffm-particle{position:absolute!important;top:-40px!important;animation:ffm-fall var(--duration) linear forwards!important;opacity:.9!important;font-size:var(--size)!important}@keyframes ffm-fall{to{transform:translate3d(var(--drift),110vh,0) rotate(660deg);opacity:.25}}
body.ffm-gay{--ffm-rainbow:linear-gradient(110deg,#ff4f7b,#ffa43a,#fff56a,#5bdfae,#56b6ff,#b07dff,#ff4f7b)}body.ffm-gay :is(h1,h2,h3,a,button):not(#ffm-panel *):not(#ffm-launch){transition:filter .2s ease!important}body.ffm-gay h1:not(#ffm-panel *),body.ffm-gay h2:not(#ffm-panel *){background-image:var(--ffm-rainbow)!important;background-size:200% 100%!important;background-clip:text!important;-webkit-background-clip:text!important;color:transparent!important}body.ffm-gay :is(button,[role=button]):not(:disabled):not([disabled]):not([aria-disabled="true"]):not(.disabled):not(#ffm-panel *):not(#ffm-launch){border-image:var(--ffm-rainbow) 1!important}body.ffm-super{--ffm-rainbow:linear-gradient(110deg,#ff4f7b,#ffa43a,#fff56a,#5bdfae,#56b6ff,#b07dff,#ff4f7b)}body.ffm-super h1:not(#ffm-panel *),body.ffm-super h2:not(#ffm-panel *){background:var(--ffm-rainbow)!important;background-size:300% 100%!important;background-clip:text!important;-webkit-background-clip:text!important;color:transparent!important;animation:ffm-shift 2.5s linear infinite!important}body.ffm-super :is(button,[role=button]):not(:disabled):not([disabled]):not([aria-disabled="true"]):not(.disabled):not(#ffm-panel *):not(#ffm-launch){box-shadow:0 0 10px #f08aee99!important;animation:ffm-glow 1.5s ease-in-out infinite alternate!important}@keyframes ffm-shift{to{background-position:300% 0}}@keyframes ffm-glow{to{box-shadow:0 0 18px #42d5ffa9}}@media(prefers-reduced-motion:reduce){body.ffm-super h1,body.ffm-super h2,body.ffm-super button,#ffm-decor .ffm-particle{animation:none!important}}

/* SUPER GAY: maximalist rainbow world, with readable content and usable controls */
@keyframes ffm-rainbow-flow{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
@keyframes ffm-holo-glow{0%,100%{filter:drop-shadow(0 0 3px #ff70cb)}50%{filter:drop-shadow(0 0 10px #63e8ff)}}
@keyframes ffm-bob{0%,100%{transform:translateY(0) rotate(-5deg)}50%{transform:translateY(-7px) rotate(6deg)}}
body.ffm-super{
 --ffm-party:linear-gradient(115deg,#ff75b5 0%,#ffb86c 14%,#fff387 28%,#75f2b0 43%,#72d9ff 58%,#a79bff 73%,#ef93ed 87%,#ff75b5 100%);
 --ffm-party-soft:linear-gradient(125deg,#fff0fa 0%,#fff5d8 20%,#e5ffe9 40%,#e6f7ff 60%,#f3e9ff 80%,#fff0fa 100%);
 --ffm-party-deep:linear-gradient(110deg,#ef3c9a,#f48b2c,#d2b500,#10b889,#248bdb,#9852e7,#ef3c9a);
 background:var(--ffm-party-soft)!important;background-size:350% 350%!important;animation:ffm-rainbow-flow 17s ease infinite!important;
}
/* Replace Forum's gray backgrounds, bars, surfaces and dividers with rainbow. */
body.ffm-super :is(header,nav,aside,footer,.sidebar,.sidebar-view,.sidebar-container,.sidebar-items-list,.top-bar,.topbar,.navbar,.menu-bar,.menu-item-view,.course-stats-view,.recently-graded-item-view,.assignment-item-view,.announcement-item-view,.submission-status-view,.status-wrapper,.root-0-2-3):not(#ffm-panel):not(#ffm-decor):not(#ffm-sidebar-item){
 border-color:#da8fe8!important;
}
body.ffm-super :is(.sidebar,.sidebar-view,.sidebar-container,.sidebar-items-list,aside,nav):not(#ffm-panel):not(#ffm-decor){background:var(--ffm-party)!important;background-size:400% 400%!important;animation:ffm-rainbow-flow 14s ease infinite!important}
body.ffm-super :is(.menu-item-view,.course-stats-view,.recently-graded-item-view,.assignment-item-view,.announcement-item-view,.submission-status-view,.status-wrapper):not(#ffm-panel):not(#ffm-decor){background:var(--ffm-party-soft)!important;background-size:250% 250%!important;border:1px solid #e5a3f0!important;border-radius:13px!important;box-shadow:0 4px 17px #b45cf52a!important}
body.ffm-super :is(.bg-gray,.bg-grey,.bg-light,.bg-white,.bg-muted,.background-gray,.background-grey,.background-light,.text-black-tint-40,.text-black-tint-70):not(#ffm-panel):not(#ffm-panel *){background-color:transparent!important;border-color:#db98ee!important}
body.ffm-super :is(hr,[role=separator]):not(#ffm-panel *){border:0!important;height:3px!important;background:var(--ffm-party-deep)!important;background-size:250% 100%!important;border-radius:10px!important}
body.ffm-super :is(.sidebar-item-view,.sidebar-sub-item-view):not(#ffm-panel *){border-radius:10px!important;margin:3px 4px!important;background:#ffffff75!important;box-shadow:inset 0 0 0 1px #ffffffb0!important}
body.ffm-super :is(.sidebar-item-view.active,.sidebar-item-view:hover,.sidebar-sub-item-view:hover):not(#ffm-panel *){background:#fff3fd!important;box-shadow:0 0 12px #ef4dceaa!important}
body.ffm-super :is(.sidebar-item-view a,.sidebar-sub-item-view a):not(#ffm-panel *){color:#3c164f!important;text-shadow:0 1px #ffffffaa!important}
body.ffm-super :is(button,[role=button],input[type=submit]):not(:disabled):not([disabled]):not([aria-disabled="true"]):not(.disabled):not(#ffm-panel *):not(#ffm-launch){background:var(--ffm-party)!important;background-size:250% 250%!important;color:#3b1648!important;border:2px solid #e06ac8!important;border-radius:11px!important;animation:ffm-rainbow-flow 5s linear infinite,ffm-holo-glow 3s ease-in-out infinite!important}
body.ffm-super :is(input,textarea,select):not(#ffm-panel *){border:2px solid #c78bea!important;background:#fff8ff!important;color:#321342!important}
body.ffm-super :is(a:not(.navigation-link),.action-link):not(#ffm-panel *){color:#ab238b!important;text-decoration-color:#ff8dcc!important}
body.ffm-super :is(.number,.bold):not(#ffm-panel *){text-shadow:0 0 5px #fa8edb55!important}
/* Fill pale/white card regions with decorative emojis, without obscuring text or clicks. */
body.ffm-super :is(.course-stats-view,.recently-graded-item-view,.assignment-item-view,.announcement-item-view):not(#ffm-panel){position:relative!important;isolation:isolate!important;overflow:hidden!important;padding-right:max(20px,2vw)!important}
body.ffm-super :is(.course-stats-view,.recently-graded-item-view,.assignment-item-view,.announcement-item-view):not(#ffm-panel)::before{content:'🌈 ✨ 💖 🦄 🌸 💎 🪩 🌟';position:absolute!important;right:10px!important;top:3px!important;font-size:17px!important;letter-spacing:5px!important;opacity:.35!important;pointer-events:none!important;white-space:nowrap!important;z-index:-1!important}
body.ffm-super :is(.course-stats-view,.recently-graded-item-view,.assignment-item-view,.announcement-item-view):nth-of-type(2n):not(#ffm-panel)::before{content:'🌺 🍓 🌞 🦋 🍭 💫 🌷 🎀'}
body.ffm-super :is(.course-stats-view,.recently-graded-item-view,.assignment-item-view,.announcement-item-view):nth-of-type(3n):not(#ffm-panel)::before{content:'🦄 💜 🌈 🧁 🌟 🪷 💗 ✨'}
body.ffm-super :is(.course-stats-view,.recently-graded-item-view,.assignment-item-view,.announcement-item-view):not(#ffm-panel)::after{content:'✨ 🌈 💖';position:absolute!important;right:8px!important;bottom:5px!important;opacity:.28!important;font-size:23px!important;pointer-events:none!important;z-index:-1!important}
body.ffm-super #ffm-decor .ffm-banner{height:10px!important;background:var(--ffm-party-deep)!important;background-size:350% 100%!important;animation:ffm-rainbow-flow 3s linear infinite!important;box-shadow:0 0 20px #ef50df!important}
body.ffm-super #ffm-decor .ffm-country{border:2px solid #ff9fe4!important;background:#fff5fc!important}
/* Never style the settings panel as a page card; prioritize accessibility. */
body.ffm-super #ffm-panel,body.ffm-super #ffm-panel *{animation:none!important;text-shadow:none!important;filter:none!important}
@media(prefers-reduced-motion:reduce){body.ffm-super,body.ffm-super :is(.sidebar,.sidebar-view,.sidebar-container,.sidebar-items-list,aside,nav,button,[role=button]),body.ffm-super #ffm-decor .ffm-banner{animation:none!important}}


/* COUNTRY MODE: preserve Forum's original surfaces, text, and contrast.
   Apply flag colors ONLY to small, explicit decorations. */
body.ffm-country-theme{--ffm-flag:linear-gradient(90deg,var(--ffm-c1) 0% 33.33%,var(--ffm-c2) 33.33% 66.66%,var(--ffm-c3) 66.66% 100%)}
body.ffm-country-theme #ffm-decor .ffm-banner{height:5px!important;background:var(--ffm-flag)!important}
body.ffm-country-theme #ffm-decor .ffm-country{border:1px solid #cbd5e1!important;background:#fff!important;color:#17212f!important}
body.ffm-country-theme #ffm-decor .ffm-stickers{font-size:20px!important;opacity:.8!important}
body.ffm-country-theme #ffm-sidebar-item>a{border-left:4px solid var(--ffm-accent)!important}
/* A genuine in-page settings view: no fake route and no modal overlay. */
body.ffm-page-open #main-semantic-content > :not(#ffm-page){display:none!important}
#ffm-page{padding:28px clamp(18px,4vw,56px)!important;min-height:70vh!important;max-width:1000px!important;margin:0 auto!important;color:#202a38!important;background:transparent!important;font:14px/1.5 system-ui,sans-serif!important}
#ffm-page *{box-sizing:border-box!important;font-family:system-ui,sans-serif!important}
#ffm-page h1{font-size:30px!important;line-height:1.25!important;margin:0 0 6px!important;color:#17212f!important;background:none!important;-webkit-text-fill-color:currentColor!important;animation:none!important}
#ffm-page p{color:#526070!important;margin:0 0 22px!important}
#ffm-page .ffm-sheet{background:#fff!important;color:#17212f!important;border:1px solid #dbe2eb!important;border-radius:14px!important;padding:24px!important;box-shadow:0 5px 22px #18223012!important;max-width:680px!important}
#ffm-page label{display:block!important;font-size:13px!important;font-weight:650!important;margin:17px 0 7px!important;color:#27374a!important}
#ffm-page select,#ffm-page input[type=range]{width:100%!important;max-width:100%!important}
#ffm-page select{background:#fff!important;color:#17212f!important;border:1px solid #b9c4d2!important;border-radius:8px!important;padding:10px!important}
#ffm-page button{border:0!important;border-radius:8px!important;padding:10px 14px!important;background:#4338ca!important;color:white!important;cursor:pointer!important;font-weight:650!important;animation:none!important;box-shadow:none!important}
#ffm-page button.secondary{background:#e9edf4!important;color:#27374a!important}
#ffm-page .ffm-row{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:10px!important}
#ffm-page .ffm-check{display:flex!important;align-items:center!important;gap:10px!important;font-size:14px!important;margin:16px 0!important}
#ffm-page .ffm-check input{accent-color:#4338ca!important}
#ffm-page small{color:#586579!important;display:block!important;margin-top:9px!important}
#ffm-page .ffm-note{background:#f3f5fa!important;border-radius:9px!important;padding:12px!important;margin-top:18px!important;color:#37465b!important}
#ffm-page[hidden]{display:none!important}
body.ffm-gay #ffm-page *,body.ffm-super #ffm-page *{animation:none!important;text-shadow:none!important;filter:none!important}

/* Accessible, theme-specific button outlines: only interactive enabled controls. */
body.ffm-country-theme :is(button,[role="button"],input[type="button"],input[type="submit"],a.btn,a.button):not(:disabled):not([disabled]):not([aria-disabled="true"]):not(.disabled):not(#ffm-page *):not(#ffm-sidebar-item *){
  border:2px solid var(--ffm-accent,#315b8e)!important;
  outline:1px solid color-mix(in srgb,var(--ffm-accent,#315b8e) 40%,transparent)!important;
  outline-offset:1px!important;
}
/* Never imply disabled buttons are clickable, including during async loading. */
body:is(.ffm-country-theme,.ffm-gay,.ffm-super) :is(button,[role="button"],input[type="button"],input[type="submit"]):is(:disabled,[disabled],[aria-disabled="true"],.disabled){
  border-image:none!important;outline:none!important;box-shadow:none!important;
  animation:none!important;filter:none!important;cursor:not-allowed!important;
}
body.ffm-super :is(button,[role="button"],input[type="button"],input[type="submit"]):is(:disabled,[disabled],[aria-disabled="true"],.disabled){background:none!important;color:inherit!important}
`;
function save(){chrome.storage.local.set({ffmSettings:settings});render()}
function make(tag,attrs={},text=''){const e=document.createElement(tag);for(const [k,v] of Object.entries(attrs)){if(k==='class')e.className=v;else e.setAttribute(k,v)}if(text)e.textContent=text;return e}
function ensureSidebar(){
  const list=document.querySelector('ul.sidebar-items-list');
  if(!list)return;
  if(!list.querySelector('#ffm-sidebar-item')){
    const li=make('li',{id:'ffm-sidebar-item',class:'sidebar-item-view'});
    const a=make('a',{class:'navigation-link flex',href:location.href,title:'Fun Mode'});
    const icon=make('span',{class:'ffm-nav-icon'},'✨');
    const label=make('span',{class:'link-text bold flex-auto'},'Fun Mode');
    a.append(icon,label);a.addEventListener('click',e=>{e.preventDefault();openSettings()});
    li.append(a);
    const allEvents=list.querySelector('li.all-events');
    if(allEvents)allEvents.after(li);else list.append(li);
  }
}
function openSettings(){
  const main=document.querySelector('#main-semantic-content');
  if(!main)return;
  if(ui.parentElement!==main)main.append(ui);
  openedAtUrl=location.href;
  document.body.classList.add('ffm-page-open');
  ui.hidden=false;
  document.getElementById('ffm-sidebar-item')?.classList.add('ffm-selected');
  drawPanel();
  main.scrollIntoView({block:'start',behavior:'instant'});
}
function closeSettings(){
  document.body.classList.remove('ffm-page-open');
  if(ui)ui.hidden=true;
  openedAtUrl=null;
  document.getElementById('ffm-sidebar-item')?.classList.remove('ffm-selected');
}
function init(){
  if(!document.body)return;
  style=make('style',{id:'ffm-css'});style.textContent=css;document.documentElement.append(style);
  ui=make('section',{id:'ffm-page','aria-label':'Forum Fun Mode settings'});ui.hidden=true;
  (document.querySelector('#main-semantic-content')||document.body).append(ui);
  ensureSidebar();
  navObserver=new MutationObserver(()=>{
    ensureSidebar();localizeWelcome();
    if(openedAtUrl && location.href!==openedAtUrl)closeSettings();
    if(openedAtUrl && !document.contains(ui)){
      const main=document.querySelector('#main-semantic-content');if(main)main.append(ui);
    }
  });
  navObserver.observe(document.body,{childList:true,subtree:true});
  decor=make('div',{id:'ffm-decor','aria-hidden':'true'});document.body.append(decor);
  chrome.storage.local.get('ffmSettings',r=>{settings={...defaults,...(r.ffmSettings||{})};if(settings.countryOn&&settings.mode==='off')settings.mode='country';settings.countryOn=settings.mode==='country';render();localizeWelcome()});
}
function drawPanel(){ui.replaceChildren();const heading=make('h1',{},'✨ Fun Mode'),subtitle=make('p',{},'Personalize your Forum experience. Choose a theme and adjust its effects.'),sheet=make('div',{class:'ffm-sheet'});ui.append(heading,subtitle,sheet);const top=make('div',{class:'ffm-row'}),sectionTitle=make('h2',{},'Appearance settings'),close=make('button',{class:'secondary',type:'button'},'Back to Forum');close.onclick=closeSettings;top.append(sectionTitle,close);sheet.append(top);const panel=sheet;
const label=(t)=>panel.append(make('label',{},t));
label('Choose one visual theme');const modes=make('select');[['off','Off · Original Forum'],['country','🌍 Country mode · polished flag accents'],['gay','🌈 Gay mode · polished rainbow'],['super','🪩 Super gay mode · rainbow overload']].forEach(([v,t])=>{let o=make('option',{value:v},t);o.selected=settings.mode===v;modes.append(o)});modes.onchange=()=>{settings.mode=modes.value;settings.countryOn=settings.mode==='country';save();drawPanel()};panel.append(modes);
const checkbox=(name,key)=>{let row=make('label',{class:'ffm-check'}),input=make('input',{type:'checkbox'});input.checked=!!settings[key];input.onchange=()=>{settings[key]=input.checked;save()};row.append(input,document.createTextNode(name));panel.append(row)};
if(settings.mode==='country'){
label('Country');const select=make('select');select.append(make('option',{value:''},'Select a country or detect your location'));Object.entries(countries).sort((a,b)=>a[1][0].localeCompare(b[1][0])).forEach(([code,data])=>{let o=make('option',{value:code},`${data[1]} ${data[0]}`);o.selected=settings.country===code;select.append(o)});select.onchange=()=>{settings.country=select.value;save();drawPanel()};panel.append(select);
const detect=make('button',{type:'button'},'📍 Detect my country');detect.style.marginTop='9px';detect.onclick=()=>{detect.disabled=true;detect.textContent='Detecting…';if(!navigator.geolocation){detect.textContent='Location unavailable';detect.disabled=false;return}navigator.geolocation.getCurrentPosition(async pos=>{try{const u=`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${encodeURIComponent(pos.coords.latitude)}&longitude=${encodeURIComponent(pos.coords.longitude)}&localityLanguage=en`;const response=await fetch(u);if(!response.ok)throw Error('Lookup failed');const data=await response.json();if(!data.countryCode)throw Error('Country not found');if(!countries[data.countryCode]){detect.textContent=`${data.countryName||data.countryCode} not in presets`;return}settings.country=data.countryCode;settings.mode='country';settings.countryOn=true;save();drawPanel()}catch(e){detect.textContent='Lookup failed — choose manually'}finally{detect.disabled=false}},()=>{detect.textContent='Permission denied — choose manually';detect.disabled=false},{enableHighAccuracy:false,timeout:12000,maximumAge:3600000})};panel.append(detect);panel.append(make('small',{},'Location is requested only when you click Detect. Coordinates are sent to BigDataCloud to identify your country; they are not stored by this extension. You can always choose a country manually.'));
checkbox('🌿 Show country emoji stickers','stickers');}
checkbox('✨ Floating sparkles / confetti','sparkles');checkbox('🎉 Extra party confetti','confetti');label(`Effects intensity: ${settings.intensity}%`);const intensity=make('input',{type:'range',min:'0',max:'100',step:'5',value:String(settings.intensity)});intensity.oninput=()=>{settings.intensity=Number(intensity.value);save();drawPanel()};panel.append(intensity);
const reset=make('button',{class:'secondary',type:'button'},'Reset settings');reset.style.marginTop='12px';reset.onclick=()=>{settings={...defaults};save();drawPanel()};panel.append(reset);panel.append(make('div',{class:'ffm-note'},'Themes are mutually exclusive. Country Mode keeps content readable with subtle flag accents and optional local nature/food motifs. Gay Mode is polished rainbow; Super Gay Mode is maximalist rainbow. Reduced-motion preferences are respected.'))}
function render(){localizeWelcome();if(!decor)return;const country=settings.mode==='country'?countries[settings.country]:null;document.body.classList.toggle('ffm-country-theme',!!country);if(country){const accent=country.slice(5,8).find(c=>{const hex=c.replace('#','');const rgb=[0,2,4].map(i=>parseInt(hex.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722<.15})||'#315b8e';document.body.style.setProperty('--ffm-accent',accent);document.body.style.setProperty('--ffm-c1',country[5]);document.body.style.setProperty('--ffm-c2',country[6]);document.body.style.setProperty('--ffm-c3',country[7]);document.body.style.setProperty('--ffm-country-emojis',JSON.stringify(`${country[2]} ${country[3]} ${country[4]} ${country[1]}`));}else{countryToastKey=null;if(countryToastTimer){clearTimeout(countryToastTimer);countryToastTimer=null}['--ffm-accent','--ffm-c1','--ffm-c2','--ffm-c3','--ffm-country-emojis'].forEach(x=>document.body.style.removeProperty(x))}document.body.classList.toggle('ffm-gay',settings.mode==='gay');document.body.classList.toggle('ffm-super',settings.mode==='super');decor.replaceChildren();if(timer)clearInterval(timer);timer=null;let banner=make('div',{class:'ffm-banner'});if(settings.mode==='gay'||settings.mode==='super')banner.style.background='linear-gradient(90deg,#fa4f87,#ffad4f,#f4e958,#4bdca8,#65b9fa,#ae7ef6)';else if(country)banner.style.background=`linear-gradient(90deg,${country.slice(5).join(',')})`;else banner.style.display='none';decor.append(banner);if(country){const key=settings.country;if(key!==countryToastKey){countryToastKey=key;if(countryToastTimer)clearTimeout(countryToastTimer);const chip=make('div',{class:'ffm-country'},`${country[1]} ${country[0]} vibes`);decor.append(chip);countryToastTimer=setTimeout(()=>{chip.remove();countryToastTimer=null},3000)}if(settings.stickers)decor.append(make('div',{class:'ffm-stickers'},`${country[2]}  ${country[3]}  ${country[4]}`))}if(settings.sparkles&&settings.mode!=='country'&&(settings.mode!=='off'||settings.confetti)){const emoji=country?[country[2],country[3],country[4],country[1],'✨']:(settings.mode==='super'?['🌈','💖','🪩','🦄','💎','🌺','🍭','✨','🌸','🦋','💫','⭐','🍓','🎀']:['✨','🌈','💫','💖','⭐']);const spawn=()=>{if(document.hidden||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const p=make('span',{class:'ffm-particle'},emoji[Math.floor(Math.random()*emoji.length)]);p.style.left=Math.random()*100+'%';p.style.setProperty('--duration',(5+Math.random()*6)+'s');p.style.setProperty('--size',(13+Math.random()*settings.intensity*.18)+'px');p.style.setProperty('--drift',((Math.random()-.5)*200)+'px');decor.append(p);p.addEventListener('animationend',()=>p.remove(),{once:true});setTimeout(()=>p.remove(),12000)};timer=setInterval(spawn,Math.max(150,1900-settings.intensity*12-(settings.mode==='super'?1000:0)-(settings.confetti?250:0)));}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
