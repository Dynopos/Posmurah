/* PROMO KAUNTERFIX: 20 PELANGGAN PERTAMA
   Kemas kini SLOT_BAKI mengikut tempahan sebenar (contoh: 20, 19, 18 ...).
   Bila SLOT_BAKI = 0, semua halaman tunjuk harga asal dan teks promo hilang.
   Selepas promo tamat, kemas kini juga harga dalam <title>, meta description,
   JSON-LD (Offer) dan llms.txt (lihat README). */
window.KF={SLOT_JUMLAH:20,SLOT_BAKI:20,HARGA_PROMO:450,HARGA_ASAL:650};
(function(K){
 K.aktif=K.SLOT_BAKI>0;
 K.harga=K.aktif?K.HARGA_PROMO:K.HARGA_ASAL;
 K.fix=function(t){return K.aktif?t:String(t).replace(/RM ?450/g,'RM'+K.HARGA_ASAL).replace(/ ?promo(si)?( RM\d+)? untuk 20 pelanggan pertama/gi,'')};
 var h=document.documentElement;h.classList.add(K.aktif?'promo-on':'promo-off');
 function run(){
  var q=function(s){return document.querySelectorAll(s)};
  q('.kf-h').forEach(function(e){e.textContent=K.harga});
  q('.kf-asal').forEach(function(e){e.textContent=K.HARGA_ASAL});
  q('.kf-baki').forEach(function(e){e.textContent=Math.max(0,K.SLOT_BAKI)});
  q('.kf-jumlah').forEach(function(e){e.textContent=K.SLOT_JUMLAH});
  q('.kf-bar i').forEach(function(e){e.style.width=Math.max(0,Math.min(100,K.SLOT_BAKI/K.SLOT_JUMLAH*100))+'%'});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})(window.KF);
