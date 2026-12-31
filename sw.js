// 공유받은 긴 글이 서버로 전송되지 않도록 주소에서 떼고 페이지를 불러온다
// 페이지는 늘 새로 받는다 (사파리가 예전 화면을 보여 주지 않게). 인터넷이 끊기면 저장된 것으로
addEventListener('install',()=>skipWaiting());
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.mode==='navigate'&&u.origin===location.origin)e.respondWith(fetch(u.origin+u.pathname,{cache:'no-store'}).catch(()=>fetch(u.origin+u.pathname)));
});
