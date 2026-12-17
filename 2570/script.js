const list=document.querySelector('#list');
const groups=[[1,4,'ข้อมูลพื้นฐานของหน่วยงาน'],[5,8,'ข่าวสาร แผนงาน การบริการ และการจัดซื้อจัดจ้าง'],[9,12,'บุคลากร เรื่องร้องเรียน และการมีส่วนร่วม'],[13,17,'มาตรการป้องกันการทุจริตและแผนส่งเสริมคุณธรรม'],[18,20,'ความเสี่ยง จริยธรรม และเจตจำนงสุจริต']];
function add(parent,tag,label=''){
 const node=document.createElement(tag);node.textContent=label;parent.append(node);return node;
}
function render(data){
 list.replaceChildren();
 for(const [start,end,title] of groups){
 const group=add(list,'details');group.open=start===1;
 add(group,'summary','MOIT '+start+'–'+end+'  ·  '+title);
 const section=add(group,'section'),nav=add(section,'nav'),panel=add(section,'article');
 for(const item of data.slice(start-1,end)){
 const btn=add(nav,'button',item.id.replace('MOIT','MOIT '));
 btn.onclick=()=>{
 for(const b of nav.children)b.setAttribute('aria-pressed',String(b===btn));
 panel.replaceChildren();add(panel,'h3',item.heading);
 const table=add(panel,'table'),head=add(add(table,'thead'),'tr');
 for(const h of ['ข้อ','รายละเอียด','ไฟล์'])add(head,'th',h);
 const body=add(table,'tbody');
 for(const [num,detail,url,round] of item.rows){
 const tr=add(body,'tr');
 if(round){tr.className='round';add(tr,'th',detail).colSpan=3;continue}
 add(tr,'th',num);add(tr,'td',detail);const cell=add(tr,'td');
 if(/^https:\/\//i.test(url)){const link=add(cell,'a','เปิด');link.href=url;link.target='_blank';link.rel='noopener noreferrer';link.title=detail}
 else{cell.textContent='—';cell.title='ยังไม่มีลิงก์เอกสาร'}
 }
 const extra=add(panel,'details');add(extra,'summary','ระยะเวลาประเมินและหมายเหตุ');add(extra,'aside',item.note);
 };
 }
 nav.firstChild.click();
 }
}
fetch('moit.json',{cache:'no-store'}).then(r=>r.json()).then(render).catch(()=>list.textContent='โหลดข้อมูลไม่ได้ กรุณาตรวจสอบไฟล์ moit.json และเปิดผ่านเว็บเซิร์ฟเวอร์');
