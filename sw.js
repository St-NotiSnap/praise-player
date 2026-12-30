// 공유받은 긴 글이 서버로 전송되지 않도록 주소에서 떼고 페이지를 불러온다
addEventListener('install',()=>skipWaiting());
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.mode==='navigate'&&u.origin===location.origin&&u.search)e.respondWith(fetch(u.origin+u.pathname));
});
