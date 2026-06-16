
function openInvite(){
 document.getElementById('cover').style.display='none';
 document.getElementById('content').style.display='block';
}
const target=new Date('2026-08-10T08:00:00');
setInterval(()=>{
 let d=Math.floor((target-new Date())/(1000*60*60*24));
 let e=document.getElementById('countdown');
 if(e) e.innerText='Menuju Hari Bahagia: '+d+' Hari';
},1000);
