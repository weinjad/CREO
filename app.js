const $=s=>document.querySelector(s),rp=n=>'Rp'+Math.round(n).toLocaleString('id-ID');
const P={oversize:{n:'T-Shirt Oversize',p:85000,m:'Cotton Combed 24s',t:'tee'},reguler:{n:'Kaos Reguler',p:70000,m:'Cotton Combed 30s',t:'tee'},hoodie:{n:'Hoodie',p:165000,m:'Fleece',t:'hood'},crew:{n:'Crewneck',p:145000,m:'Fleece',t:'hood'},tote:{n:'Tote Bag',p:55000,m:'Kanvas',t:'tote'}};
const COL=[['#ffffff','Putih'],['#0A0B2E','Navy'],['#111111','Hitam'],['#F45132','Coral'],['#d9c9a8','Krem'],['#7a8f6b','Sage'],['#9fb7e0','Biru muda']];
const PATH={tee:'M95 40L60 55L20 120L55 140L75 120V350H245V120L265 140L300 120L260 55L225 40Q160 75 95 40Z',hood:'M95 45L55 60L15 190L50 200L75 150V350H245V150L270 200L305 190L265 60L225 45Q160 95 95 45Z',tote:'M110 120C110 20 210 20 210 120M95 110H225L245 350H75Z'};
const AREA={S:[130,110,60,60],A4:[95,100,130,170],A3:[85,95,150,215]};
const AP={S:10000,A4:25000,A3:40000};
let S={prod:'oversize',color:'#ffffff',side:'depan',items:{depan:[],belakang:[],lengan:[]},sel:null},cart=[],uid=1,orders={};
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('show'),2600)}
function shirt(type,color,sw){const dk=(color=='#ffffff'||color=='#d9c9a8'||color=='#9fb7e0');return `<path d="${PATH[type]}" fill="${color}" stroke="${dk?'#c9cbd8':'rgba(0,0,0,.25)'}" stroke-width="2" stroke-linejoin="round"/>`+(type=='tote'?'':`<path d="M95 40Q160 75 225 40" fill="none" stroke="rgba(0,0,0,.18)" stroke-width="6"/>`)+`<path d="M110 200Q160 215 210 200M100 290Q160 305 220 290" fill="none" stroke="rgba(0,0,0,.06)" stroke-width="10"/><defs><linearGradient id="fg" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".10"/><stop offset=".5" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".14"/></linearGradient></defs><path d="${PATH[type]}" fill="url(#fg)"/>`}
/* hero */
const HD=[['Create Your Own Style','#0A0B2E','#ffffff'],['Kopi dulu','#ffffff','#0A0B2E'],['Angkatan 2026','#0A0B2E','#F45132'],['Weekend Club','#F45132','#d9c9a8']];
let hi=0;function hero(){const d=HD[hi++%HD.length];const w=d[0].split(' ');$('#hero').innerHTML=shirt('tee',d[2])+w.map((x,i)=>`<text x="160" y="${150+i*34}" text-anchor="middle" font-family="Plus Jakarta Sans,sans-serif" font-weight="800" font-size="30" fill="${d[1]}">${x}</text>`).join('')+`<circle cx="160" cy="${170+w.length*34}" r="9" fill="#F45132"/>`}
hero();setInterval(hero,2600);
/* katalog */
let fm='Semua';
function cat(){const ms=['Semua',...new Set(Object.values(P).map(p=>p.m))];$('#fil').innerHTML=ms.map(m=>`<button class="chip ${m==fm?'on':''}" data-m="${m}">${m}</button>`).join('');
$('#cat').innerHTML=Object.entries(P).filter(([k,p])=>fm=='Semua'||p.m==fm).map(([k,p])=>`<div class="card"><svg viewBox="0 0 320 380">${shirt(p.t,'#0A0B2E')}</svg><h3>${p.n}</h3><small>${p.m}</small><div class="dots">${COL.slice(0,6).map(c=>`<i style="background:${c[0]}" title="${c[1]}"></i>`).join('')}</div><span class="price">mulai ${rp(p.p)}</span><button class="btn" data-p="${k}">Desain ini</button></div>`).join('')}
$('#fil').onclick=e=>{if(e.target.dataset.m){fm=e.target.dataset.m;cat()}};
$('#cat').onclick=e=>{const k=e.target.dataset.p;if(k){S.prod=k;$('#prod').value=k;render();location.hash='studio'}};
$('#prod').innerHTML=Object.entries(P).map(([k,p])=>`<option value="${k}">${p.n} – ${p.m} (${rp(p.p)})</option>`).join('');
$('#sw').innerHTML=COL.map(c=>`<button style="background:${c[0]}" data-c="${c[0]}" title="${c[1]}" aria-label="${c[1]}"></button>`).join('');
$('#prod').onchange=e=>{S.prod=e.target.value;S.sel=null;render()};
$('#sw').onclick=e=>{if(e.target.dataset.c){S.color=e.target.dataset.c;render()}};
/* studio */
const SIDES=[['depan','Depan'],['belakang','Belakang'],['lengan','Lengan']];
function area(){const t=P[S.prod].t;if(S.side=='lengan')return t=='tote'?null:[18,95,40,55];const a=AREA[$('#area').value];return t=='tote'?[a[0]-10,Math.max(a[1]+60,150),a[2],Math.min(a[3],160)]:a}
function render(){
$('#tabs').innerHTML=SIDES.map(s=>`<button class="chip ${s[0]==S.side?'on':''}" data-s="${s[0]}">${s[1]}${S.items[s[0]].length?' ('+S.items[s[0]].length+')':''}</button>`).join('');
$('#sn').textContent=SIDES.find(s=>s[0]==S.side)[1];
document.querySelectorAll('#sw button').forEach(b=>b.classList.toggle('on',b.dataset.c==S.color));
const a=area(),t=P[S.prod].t;
let h=`<svg viewBox="0 0 320 380">${shirt(t,S.color)}${a?`<rect x="${a[0]}" y="${a[1]}" width="${a[2]}" height="${a[3]}" rx="4" fill="none" stroke="#F45132" stroke-width="1.5" stroke-dasharray="6 4"/>`:''}</svg>`;
const cv=$('#cv');cv.innerHTML=h;
if(!a)cv.insertAdjacentHTML('beforeend','<p class="mut" style="position:absolute;top:150px;width:100%;text-align:center">Tote bag tidak punya lengan.</p>');
S.items[S.side].forEach(it=>{const d=document.createElement('div');d.className='it'+(it.id==S.sel?' sel':'');d.dataset.id=it.id;
d.style.cssText=`left:${it.x}px;top:${it.y}px;transform:rotate(${it.r}deg) scaleX(${it.fl?-1:1})`;
if(it.type=='t'){d.textContent=it.text;d.style.cssText+=`;font-size:${it.s}px;color:${it.c};font-family:'${it.f}',sans-serif;font-weight:${it.b===false?400:800};font-style:${it.i?'italic':'normal'};letter-spacing:${it.ls||0}px`}else{d.style.width=it.s+'px';d.innerHTML=`<img src="${it.src}" alt="Gambar">`}
cv.appendChild(d)});
price();}
$('#tabs').onclick=e=>{if(e.target.dataset.s){S.side=e.target.dataset.s;S.sel=null;render()}};
function addItem(o){snap();const a=area()||[100,100,100,100];S.items[S.side].push(Object.assign({id:uid++,x:a[0]+8,y:a[1]+8,r:0},o));S.sel=uid-1;sync();render()}
function sel(){return S.items[S.side].find(i=>i.id==S.sel)}
function sync(){const i=sel();if(!i)return;$('#sz').value=i.s;$('#rt').value=i.r;$('#ls').value=i.ls||0;$('#et').value=i.type=='t'?i.text:'';if(i.type=='t'){$('#ec').value=i.c;$('#ef').value=i.f}}
$('#addT').onclick=()=>{const v=$('#tx').value.trim();if(!v){toast('Ketik teks dulu.');return}addItem({type:'t',text:v,s:30,c:$('#col').value,f:$('#font').value});$('#tx').value=''};
$('#up').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const w=$('#wr');const low=im.naturalWidth<600;w.className='warn show'+(low?'':' ok');w.textContent=low?`Resolusi rendah (${im.naturalWidth}px). Gambar bisa buram saat dicetak; gunakan minimal 600px lebar atau file SVG.`:`Resolusi baik (${im.naturalWidth}px). Siap cetak.`;addItem({type:'i',src:r.result,s:90})};im.src=r.result};r.readAsDataURL(f);e.target.value=''};
$('#sz').oninput=e=>{const i=sel();if(i){i.s=+e.target.value;render()}};
$('#rt').oninput=e=>{const i=sel();if(i){i.r=+e.target.value;render()}};
$('#del').onclick=()=>{snap();S.items[S.side]=S.items[S.side].filter(i=>i.id!=S.sel);S.sel=null;render()};
['area','met'].forEach(k=>$('#'+k).onchange=render);
// drag
let dr=null;
$('#cv').addEventListener('pointerdown',e=>{const el=e.target.closest('.it');if(!el){if(S.sel){S.sel=null;render()}return}S.sel=+el.dataset.id;snap();const i=sel();dr={i,sx:e.clientX,sy:e.clientY,ox:i.x,oy:i.y};sync();document.querySelectorAll('.it').forEach(n=>n.classList.toggle('sel',n==el));el.setPointerCapture(e.pointerId)});
$('#cv').addEventListener('pointermove',e=>{if(!dr)return;dr.i.x=dr.ox+e.clientX-dr.sx;dr.i.y=dr.oy+e.clientY-dr.sy;const el=document.querySelector('.it.sel');if(el){el.style.left=dr.i.x+'px';el.style.top=dr.i.y+'px'}});
addEventListener('pointerup',()=>dr=null);
// harga
function unit(){const used=Object.entries(S.items).filter(([k,v])=>v.length);const n=Math.max(used.length,0);const base=P[S.prod].p,ar=AP[$('#area').value],me=+$('#met').value;
const extra=n?(ar+me)*n:0;return{total:base+extra,base,extra,n,ar,me}}
function price(){const u=unit();$('#pr').textContent=rp(u.total);$('#brk').textContent=`Kain ${rp(u.base)} + cetak ${rp(u.extra)} (${u.n} sisi). Diskon 10% mulai 12 pcs.`;
const m=$('#met').selectedOptions[0].text.split(' ')[0];$('#est').textContent=`Estimasi produksi ${m=='Bordir'?'5–7':m=='DTF'?'2–3':'3–4'} hari kerja, belum termasuk pengiriman.`}
$('#add').onclick=()=>{const u=unit();if(!u.n){toast('Tambahkan teks atau gambar dulu.');return}
const prev=`<svg viewBox="0 0 320 380">${shirt(P[S.prod].t,S.color)}</svg>`;
cart.push({id:uid++,name:P[S.prod].n,color:S.color,sides:u.n,met:$('#met').selectedOptions[0].text.split(' ')[0],area:$('#area').value,price:u.total,qty:1});drawCart();toast('Ditambahkan ke keranjang.')};
$('#save').onclick=()=>{try{localStorage.setItem('creo-draft',JSON.stringify({prod:S.prod,color:S.color,items:S.items}));toast('Draf tersimpan di perangkat ini.')}catch(e){toast('Penyimpanan tidak tersedia di browser ini.')}};
$('#shr').onclick=async()=>{const txt=`Desain CREO saya: ${P[S.prod].n} warna ${COL.find(c=>c[0]==S.color)[1]}, ${unit().n} sisi cetak, ${rp(unit().total)}/pcs.`;try{if(navigator.share)await navigator.share({title:'Desain CREO',text:txt});else{await navigator.clipboard.writeText(txt);toast('Ringkasan desain disalin.')}}catch(e){toast('Gagal membagikan. Coba lagi.')}};
try{const d=JSON.parse(localStorage.getItem('creo-draft')||'null');if(d&&d.items){S.prod=d.prod;S.color=d.color;S.items=d.items;uid=1000;$('#prod').value=S.prod}}catch(e){}
/* galeri */
const G=[['Kopi dulu','#ffffff','#0A0B2E','Naya'],['Weekend Club','#0A0B2E','#F45132','Dimas'],['Angkatan 2026','#d9c9a8','#0A0B2E','Fakultas Teknik'],['Jalan pagi','#7a8f6b','#ffffff','Sari'],['Band kantin','#111111','#F45132','Rangga'],['Bukan hari Senin','#9fb7e0','#0A0B2E','Bimo']];
$('#gal').innerHTML=G.map((g,i)=>`<div class="card"><svg viewBox="0 0 320 380">${shirt('tee',g[1])}<text x="160" y="160" text-anchor="middle" font-family="Plus Jakarta Sans,sans-serif" font-weight="800" font-size="26" fill="${g[2]}">${g[0]}</text></svg><h3>${g[0]}</h3><small>oleh ${g[3]}</small><div class="row"><button class="btn" data-g="${i}">Pakai template</button></div></div>`).join('');
$('#gal').onclick=e=>{const i=e.target.dataset.g;if(i==null)return;const g=G[i];S.prod='oversize';$('#prod').value='oversize';S.color=g[1];S.side='depan';S.items={depan:[],belakang:[],lengan:[]};const a=AREA.A4;addItem({type:'t',text:g[0],s:26,c:g[2],f:'Plus Jakarta Sans'});location.hash='studio';toast('Template dimuat. Ubah sesukamu.')};
/* checkout */
function drawCart(){$('#cc').textContent=cart.reduce((a,c)=>a+c.qty,0);
$('#ci').innerHTML=cart.length?cart.map(c=>`<div class="line"><span><b>${c.name}</b> · ${COL.find(x=>x[0]==c.color)[1]}<br><small class="mut">${c.sides} sisi, ${c.area}, ${c.met} · ${rp(c.price)}/pcs</small></span><span class="row"><input type="number" min="1" max="500" value="${c.qty}" data-q="${c.id}" style="width:64px;border:1.5px solid var(--line);border-radius:8px;padding:6px;background:var(--bg)" aria-label="Jumlah"><button data-r="${c.id}">Hapus</button></span></div>`).join(''):'<p class="mut">Keranjang masih kosong. Buat desain pertamamu di studio.</p>';tot()}
let promo=null;function tot(){let s=0;cart.forEach(c=>{s+=c.price*c.qty*(c.qty>=12?.9:1)});const d=promo=='CREO10'?s*.1:0;let o=cart.length?+$('#kr').value:0;if(promo=='GRATISONGKIR')o=0;$('#st').textContent=rp(s);$('#dc').textContent='-'+rp(d);$('#ok').textContent=rp(o);$('#tt').textContent=rp(s-d+o)}
$('#ci').onchange=e=>{const c=cart.find(x=>x.id==e.target.dataset.q);if(c){c.qty=Math.max(1,+e.target.value||1);drawCart()}};
$('#ci').onclick=e=>{if(e.target.dataset.r){cart=cart.filter(x=>x.id!=e.target.dataset.r);drawCart()}};
$('#kr').onchange=tot;
$('#pb').onclick=()=>{if(!cart.length){toast('Keranjang masih kosong.');return}if(!$('#nm').value.trim()||!$('#ad').value.trim()){toast('Isi nama dan alamat penerima.');return}
const code='CREO-'+Math.floor(10000+Math.random()*89999);orders[code]={n:cart.length,t:$('#tt').textContent,at:new Date()};cart=[];drawCart();$('#oc').value=code;toast('Pesanan dibuat. Kode: '+code);location.hash='pesanan';$('#oq').click()};
$('#oq').onclick=()=>{const c=$('#oc').value.trim().toUpperCase(),o=orders[c],b=$('#os');b.style.display='block';
b.innerHTML=o?`<b>${c}</b> · ${o.n} item · ${o.t}<div class="steps" style="margin-top:14px"><div style="border-color:#2a9d5a"><h3>Pembayaran diterima</h3></div><div><h3>Sedang dicetak</h3><p>Estimasi 2–5 hari kerja</p></div><div style="opacity:.5"><h3>Dikirim</h3></div></div>`:'Kode pesanan tidak ditemukan. Periksa lagi penulisannya (contoh: CREO-12345). Ini adalah demo, hanya kode yang dibuat di sesi ini yang dikenali.'};
cat();render();drawCart();
/* menu mobile */
$('#mb').onclick=()=>{const n=$('#nv'),o=n.classList.toggle('open');$('#mb').setAttribute('aria-expanded',o)};
$('#nv').onclick=e=>{if(e.target.tagName=='A'){$('#nv').classList.remove('open');$('#mb').setAttribute('aria-expanded',false)}};

/* fitur studio lanjutan */
let hist=[],fut=[];
function snap(){hist.push(JSON.stringify(S.items));if(hist.length>40)hist.shift();fut=[]}
function setColor(v){$('#col').value=v;$('#ec').value=v;const i=sel();if(i&&i.type=='t'){i.c=v;render()}}
const QC=['#0A0B2E','#ffffff','#111111','#F45132','#FFD23F','#2EC4B6','#7B2CBF','#2a9d5a'];
$('#qs').innerHTML=QC.map(c=>`<button style="background:${c}" data-q="${c}" aria-label="Warna ${c}"></button>`).join('');
$('#qs').onclick=e=>{if(e.target.dataset.q){snap();setColor(e.target.dataset.q)}};
$('#ef').innerHTML=$('#font').innerHTML;
$('#ec').oninput=e=>setColor(e.target.value);$('#ec').onpointerdown=snap;
$('#col').oninput=e=>setColor(e.target.value);
$('#ef').onchange=e=>{const i=sel();if(i&&i.type=='t'){snap();i.f=e.target.value;render()}else $('#font').value=e.target.value};
$('#et').onfocus=snap;$('#et').oninput=e=>{const i=sel();if(i&&i.type=='t'){i.text=e.target.value||' ';render()}};
['sz','rt','ls'].forEach(k=>$('#'+k).addEventListener('pointerdown',snap));
$('#ls').oninput=e=>{const i=sel();if(i){i.ls=+e.target.value;render()}};
function tg(k){const i=sel();if(!i||i.type!='t'){toast('Pilih elemen teks dulu.');return}snap();i[k]=k=='b'?(i.b===false):!i[k];render()}
$('#bd').onclick=()=>tg('b');$('#itl').onclick=()=>tg('i');
$('#ce').onclick=()=>{const i=sel(),el=document.querySelector('.it.sel');if(!i||!el){toast('Pilih elemen dulu.');return}snap();const a=area()||[0,0,320,0];i.x=a[0]+(a[2]-el.offsetWidth)/2;render()};
$('#fr').onclick=()=>{const l=S.items[S.side],k=l.findIndex(i=>i.id==S.sel);if(k<0){toast('Pilih elemen dulu.');return}snap();l.push(l.splice(k,1)[0]);render()};
$('#dp').onclick=()=>{const i=sel();if(!i){toast('Pilih elemen dulu.');return}snap();const n=Object.assign({},i,{id:uid++,x:i.x+16,y:i.y+16});S.items[S.side].push(n);S.sel=n.id;render()};
$('#fl').onclick=()=>{const i=sel();if(!i||i.type!='i'){toast('Pilih gambar dulu.');return}snap();i.fl=!i.fl;render()};
$('#clr').onclick=()=>{if(!S.items[S.side].length)return;snap();S.items[S.side]=[];S.sel=null;render()};
$('#un').onclick=()=>{if(!hist.length){toast('Tidak ada yang bisa diurungkan.');return}fut.push(JSON.stringify(S.items));S.items=JSON.parse(hist.pop());S.sel=null;render()};
$('#re').onclick=()=>{if(!fut.length){toast('Tidak ada yang bisa diulang.');return}hist.push(JSON.stringify(S.items));S.items=JSON.parse(fut.pop());S.sel=null;render()};
addEventListener('keydown',e=>{if(/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)||!sel())return;const i=sel(),st=e.shiftKey?10:1;
if(e.key=='Delete'||e.key=='Backspace'){e.preventDefault();$('#del').click()}
else if(e.key.startsWith('Arrow')){e.preventDefault();i.x+=e.key=='ArrowRight'?st:e.key=='ArrowLeft'?-st:0;i.y+=e.key=='ArrowDown'?st:e.key=='ArrowUp'?-st:0;render()}});
$('#pa').onclick=()=>{const v=$('#pc').value.trim().toUpperCase();if(v=='CREO10'||v=='GRATISONGKIR'){promo=v;toast(v=='CREO10'?'Diskon 10% dipasang.':'Gratis ongkir dipasang.')}else{promo=null;toast('Kode promo tidak dikenal.')}tot()};
$('#dl').onclick=async()=>{const c=document.createElement('canvas');c.width=640;c.height=760;const x=c.getContext('2d');x.scale(2,2);x.fillStyle='#fff';x.fillRect(0,0,320,380);const p=new Path2D(PATH[P[S.prod].t]);x.fillStyle=S.color;x.fill(p);x.strokeStyle='rgba(0,0,0,.2)';x.lineWidth=2;x.stroke(p);
for(const it of S.items[S.side]){const el=document.querySelector(`.it[data-id="${it.id}"]`);if(!el)continue;const w=el.offsetWidth,h=el.offsetHeight;x.save();x.translate(it.x+w/2,it.y+h/2);x.rotate(it.r*Math.PI/180);if(it.fl)x.scale(-1,1);
if(it.type=='t'){x.font=`${it.i?'italic ':''}${it.b===false?400:800} ${it.s}px '${it.f}',sans-serif`;if('letterSpacing' in x)x.letterSpacing=(it.ls||0)+'px';x.fillStyle=it.c;x.textBaseline='middle';x.textAlign='center';x.fillText(it.text,0,0)}
else{const im=new Image();im.src=it.src;try{await im.decode()}catch(e){}x.drawImage(im,-w/2,-h/2,w,h)}x.restore()}
const a=document.createElement('a');a.download='desain-creo-'+S.side+'.png';a.href=c.toDataURL('image/png');a.click();toast('Preview diunduh.')};
