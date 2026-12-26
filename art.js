// Bộ hình thiết bị, vẽ bằng SVG. Mỗi hình nằm trong khung 100 x 76.
const INK='#1b2250';
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
// khung máy có mặt trên, mặt trước và mặt hông
function chassis(x,y,w,h,d,front,top,side){return `
 <path d="M${x} ${y}l${d} ${-d}h${w}l${-d} ${d}z" fill="${top}"/>
 <path d="M${x+w} ${y}l${d} ${-d}v${h}l${-d} ${d}z" fill="${side}"/>
 <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${front}"/>
 <path d="M${x+2} ${y+2.2}h${w-4}" stroke="#fff" stroke-opacity=".45" stroke-width="1.6"/>
 <path d="M${x} ${y}l${d} ${-d}h${w}v${h}l${-d} ${d}h${-w}zM${x} ${y}h${w}v${h}M${x+w} ${y}l${d} ${-d}" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`}
const rj=(x,y,led)=>`<path d="M${x} ${y}h7v6h-1.6v1.6h-3.8V${y+6}H${x}z" fill="${INK}"/><path d="M${x+1.6} ${y+1.2}v2M${x+3.5} ${y+1.2}v2M${x+5.4} ${y+1.2}v2" stroke="#ffc72c" stroke-width=".8"/><circle cx="${x+1.4}" cy="${y-2}" r="1" fill="${led}"/>`;
const sfp=(x,y)=>`<rect x="${x}" y="${y}" width="9" height="6" rx="1" fill="#cfd6e6" stroke="${INK}" stroke-width="1.2"/><circle cx="${x+3}" cy="${y+3}" r="1.3" fill="${INK}"/><circle cx="${x+6.2}" cy="${y+3}" r="1.3" fill="${INK}"/>`;
const vents=(x,y,n)=>rep(n,i=>`<path d="M${x+i*4} ${y}l5 -5" stroke="${INK}" stroke-opacity=".35" stroke-width="1.6"/>`);
const ART={
 router:()=>`<ellipse cx="50" cy="68" rx="42" ry="5" fill="${INK}" opacity=".18"/>
  ${chassis(8,30,74,34,12,'#3f7de0','#8db8ff','#2a56ad')}${vents(24,26,12)}
  <rect x="12" y="35" width="48" height="11" rx="1.5" fill="#d9e4fb" stroke="${INK}" stroke-width="1.4"/>
  ${rep(4,i=>sfp(15+i*11,37.5))}
  <rect x="12" y="49" width="48" height="11" rx="1.5" fill="#d9e4fb" stroke="${INK}" stroke-width="1.4"/>
  ${rep(4,i=>sfp(15+i*11,51.5))}
  <circle cx="71" cy="47" r="8.5" fill="#fff" stroke="${INK}" stroke-width="1.8"/>
  <path d="M71 41.200v4M71 48.800v4M65.200 47h4M72.800 47h4" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>
  <path d="M69.300 42.800l1.700-1.800 1.700 1.800M69.300 51.200l1.700 1.800 1.700-1.800M75.200 45.300l1.800 1.700-1.800 1.700M66.800 45.300L65 47l1.800 1.700" fill="none" stroke="${INK}" stroke-width="1.400" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="65" cy="35" r="1.500" fill="#7dffb0"/><circle cx="70" cy="35" r="1.500" fill="#7dffb0"/><circle cx="75" cy="35" r="1.500" fill="#ffc72c"/>`,
 switch:()=>`<ellipse cx="50" cy="66" rx="45" ry="5" fill="${INK}" opacity=".18"/>
  ${chassis(4,38,82,25,11,'#17a7a3','#7be3dc','#0c7573')}${vents(30,34.5,11)}
  <rect x="8" y="42" width="60" height="18" rx="1.500" fill="#d8f5f2" stroke="${INK}" stroke-width="1.400"/>
  ${rep(6,i=>rj(11+i*9.400,48.500,i%3==1?'#ffc72c':'#1fc26b'))}
  <path d="M12 58.300h52" stroke="${INK}" stroke-opacity=".25"/>
  <rect x="71" y="43" width="12" height="6" rx="1" fill="${INK}"/><path d="M73 46h5" stroke="#7dffb0" stroke-width="1.300"/>
  ${sfp(72.500,52.500)}`,
 firewall:()=>`<ellipse cx="50" cy="68" rx="42" ry="5" fill="${INK}" opacity=".18"/>
  ${chassis(8,32,74,32,12,'#f26b21','#ffb184','#b5440a')}${vents(24,28,12)}
  <rect x="12" y="37" width="30" height="22" rx="1.500" fill="#ffe3d3" stroke="${INK}" stroke-width="1.400"/>
  <path d="M12 44.300h30M12 51.600h30M22 37v7.300M33 37v7.300M17 44.300v7.300M28 44.300v7.300M38 44.300v7.300M22 51.600V59M33 51.600V59" stroke="${INK}" stroke-width="1.300"/>
  ${rj(47,50,'#1fc26b')}
  <path d="M66 14l15 5v13c0 10-7 16-15 20-8-4-15-10-15-20V19z" fill="#fff" stroke="${INK}" stroke-width="2.600" stroke-linejoin="round"/>
  <path d="M66 19l10 3.500V32c0 7-4.500 11.300-10 14.300z" fill="#ffc72c"/>
  <path d="M59.500 32l5 5 8.500-10" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
 server:()=>`<ellipse cx="50" cy="71" rx="32" ry="4.500" fill="${INK}" opacity=".18"/>
  ${chassis(22,14,46,55,9,'#6a5acd','#b9aeff','#43379c')}
  ${rep(4,i=>`<rect x="26" y="${18+i*10}" width="38" height="8" rx="1.500" fill="#e6e2ff" stroke="${INK}" stroke-width="1.300"/>${rep(3,j=>`<rect x="${28+j*8}" y="${20+i*10}" width="6.500" height="4" rx=".600" fill="#8f84dd" stroke="${INK}" stroke-width=".800"/>`)}<circle cx="55.500" cy="${22+i*10}" r="1.400" fill="#1fc26b"/><circle cx="60" cy="${22+i*10}" r="1.400" fill="${i==2?'#f26b21':'#ffc72c'}"/>`)}
  <path d="M29 63h32" stroke="${INK}" stroke-width="2.400" stroke-dasharray="2 2"/>`,
 pc:()=>`<ellipse cx="50" cy="70" rx="38" ry="4.500" fill="${INK}" opacity=".18"/>
  <path d="M43 50h14l3 11H40z" fill="#aeb7d0" stroke="${INK}" stroke-width="2.400" stroke-linejoin="round"/>
  <rect x="14" y="8" width="72" height="45" rx="5" fill="#eef1fa" stroke="${INK}" stroke-width="2.600"/>
  <rect x="19" y="13" width="62" height="33" rx="2" fill="${INK}"/>
  <path d="M19 13h34L36 46H19z" fill="#fff" opacity=".09"/>
  <path d="M25 21l5 4-5 4M34 30h9M25 36h22M25 41h14" fill="none" stroke="#7dffb0" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M58 37h4v-5h5v-6h5v-5" fill="none" stroke="#ffc72c" stroke-width="2.400" stroke-linejoin="round"/>
  <path d="M27 61h46l5 8H22z" fill="#fff" stroke="${INK}" stroke-width="2.300" stroke-linejoin="round"/>
  <path d="M30 64h40M28 66.700h44" stroke="${INK}" stroke-width="1.300" stroke-dasharray="3 1.600"/>`,
 cloud:()=>`<ellipse cx="50" cy="68" rx="38" ry="4.500" fill="${INK}" opacity=".18"/>
  <path d="M24 62c-10 0-17-7-17-15.500S14 32 22 31.500C24 19 34 11 46 11c11 0 20 6.500 23.500 16C82 26 93 34 93 45.500 93 55 85 62 75 62z" fill="#fff" stroke="${INK}" stroke-width="2.600" stroke-linejoin="round"/>
  <path d="M14 48c0 6 5 10 11 10h50c7 0 13-4 14-11-4 5-9 7-16 7H28c-7 0-12-2-14-6z" fill="#c9dcff"/>
  <circle cx="50" cy="38" r="14" fill="#8db8ff" stroke="${INK}" stroke-width="2"/><ellipse cx="50" cy="38" rx="6" ry="14" fill="none" stroke="${INK}" stroke-width="1.600"/><path d="M36 38h28M38.500 31h23M38.500 45h23" stroke="${INK}" stroke-width="1.600"/>`,
};
// gói tin: phong bì có khuôn mặt
const PACKET=(c='#ffc72c',mood=1)=>`<g><rect x="-15" y="-10" width="30" height="21" rx="3.500" fill="${c}" stroke="${INK}" stroke-width="2.300"/><path d="M-14 -8.500L0 2l14-10.500" fill="#fff" fill-opacity=".55" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><circle cx="-5" cy="4.500" r="1.500" fill="${INK}"/><circle cx="5" cy="4.500" r="1.500" fill="${INK}"/><path d="${mood?'M-2.500 6.200q2.500 2.500 5 0':'M-2.500 8q2.500-2.500 5 0'}" fill="none" stroke="${INK}" stroke-width="1.400" stroke-linecap="round"/></g>`;
const VAN=`<g><ellipse cx="46" cy="55" rx="48" ry="4" fill="${INK}" opacity=".25"/>
 <path d="M3 48V13c0-3 2-5 5-5h48c10 0 15 6 19 15l12 5c3 1 4 3 4 6v14z" fill="#fff" stroke="${INK}" stroke-width="2.800" stroke-linejoin="round"/>
 <path d="M3 34h88v14H3z" fill="#19b5b0" stroke="${INK}" stroke-width="2.200"/>
 <path d="M52 13h5c6 0 10 4 13 11l-1 2H52z" fill="#bfe3ff" stroke="${INK}" stroke-width="2.200" stroke-linejoin="round"/>
 <path d="M56 24l5-9" stroke="#fff" stroke-width="2"/>
 <path d="M4 4h42M10 4v4M40 4v4M16 1.500v5M24 1.500v5M32 1.500v5" stroke="${INK}" stroke-width="2.200" stroke-linecap="round"/>
 <path d="M14 23h9m4 0h9M18.500 23v-5h13v5M25 18v-3" fill="none" stroke="${INK}" stroke-width="2.200"/><rect x="11" y="22" width="9" height="7" rx="1.500" fill="#ffc72c" stroke="${INK}" stroke-width="1.800"/><rect x="30" y="22" width="9" height="7" rx="1.500" fill="#ffc72c" stroke="${INK}" stroke-width="1.800"/>
 <path d="M88 37h4v5h-5z" fill="#ffc72c" stroke="${INK}" stroke-width="1.600"/>
 ${[20,72].map(x=>`<g class="wheel" style="transform-origin:${x}px 49px"><circle cx="${x}" cy="49" r="8.500" fill="${INK}"/><circle cx="${x}" cy="49" r="4" fill="#dfe5f4"/><path d="M${x-4} 49h8M${x} 45v8" stroke="${INK}" stroke-width="1.300"/></g>`).join('')}</g>`;
const STAR=on=>`<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 2.500l2.900 6.100 6.600.8-4.900 4.500 1.300 6.600L12 17.200l-5.900 3.300 1.300-6.600L2.500 9.400l6.600-.8z" fill="${on?'#ffc72c':'#fff'}" stroke="${INK}" stroke-width="1.800" stroke-linejoin="round"/></svg>`;
const HEART=on=>`<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 21C5 15.500 2 12 2 8a5 5 0 0 1 10-1.500A5 5 0 0 1 22 8c0 4-3 7.500-10 13z" fill="${on?'#ffc72c':'none'}" stroke="${on?INK:'#fff'}" stroke-width="2" stroke-linejoin="round"/></svg>`;
const pic=(k,w=100)=>`<svg viewBox="0 0 100 76" width="${w}" aria-hidden="true">${ART[k]()}</svg>`;
