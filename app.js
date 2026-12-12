const $=s=>document.querySelector(s);
const projects=[
['海露 · 给眼睛放个假','平面','系列海报',[5,6,7],'#d7e4eb','题海、人海、网海，换片真海。\n我把三个带“海”的日常说法画成了真正的海。试卷上的墨迹、地图上的路线和手机里的光，都在一滴水落下的地方变成海面。三张海报共用同一个动作，让备考、通勤和刷屏的人都能找到自己的那一刻。'],
['梅酒 · 午后光影','摄影','产品棚拍',[22,21,24,20,23],'','一瓶梅酒需要两种照片。白底图用来交代瓶身、标签和不同角度的细节，场景图则邀请人想象打开它的时刻。\n我让暖光穿过玻璃，用松果和木片衬出酒液的琥珀色，再用斜向的影子把视线带回瓶身。'],
['三福 · 拼上这一块，搭出新生活','平面','系列海报',[2,3,4],'#ebe2d8','把换一种生活方式，画成拼上一块拼图。\n每张海报都保留同一间灰色房间，让色彩从拼图的接缝处展开。粉、黄、蓝分别对应美妆、穿搭和兴趣场景，让三种生活想象有各自的颜色。'],
['HORSH · 先吃了','平面','系列海报',[8,9,10],'#ded7c9','还没拍，还没涂，还没分，盘子已经空了。\n我把食物从画面里拿掉，只留下碎屑和来不及完成的手势。用手机拍照、给饼干涂酱、分给朋友，观众从这些动作里就能读出食物消失得有多快。'],
['未说出口 / 未寄出的夏天','摄影','人像棚拍',[30,26,27,28,29],'','同一个人，视线稍稍移开，照片里的故事也跟着改变。\n《未说出口》保留黑色背景和人物之间的距离，把注意力放在眼神和手势上。《未寄出的夏天》加入手写字和暖色纸张，像一封停在落笔前的信。'],
['日常的切片','摄影','自然与建筑',[17,15,16,18],'','在红墙前等光落下，沿梧桐树的中线望向远处，再从一扇葫芦窗里看秋天。这组照片记录我如何借树干、山崖和窗框，给风景找一个边界。\n《红墙秋影》　《秋日梧桐》　《云崖松影》　《葫芦窗里的秋天》']
];
projects.push(['金陵明筑 · 明孝陵','画册','独立创作　/　摄影与版式设计',Array.from({length:6},(_,i)=>'book'+i),'','从红墙的色彩走近门洞，再把镜头转向神道上的石像和屋檐的细部。我用这四组照片编排了一条纸上游线，独立完成选题、摄影、文案、后期和 12 页版式设计。']);
const cv=[
['品牌研究与广告脚本','lululemon 中国市场整合营销传播研究\n人们选择运动服时，如何表达自己对运动和身份的理解？我以这个问题切入，对照品牌定位、消费者认知与传播策略，提出传播优化方向。\n\n舒适达商业广告\n负责商业广告创意构思与脚本撰写。'],
['校园活动与内容运营','营销与物流管理学院分团委副书记　｜　2026.06 至今\n从组织部部员、部长到分团委副书记，我统筹智慧团建及日常团务，对接 21 名团支书，协调老师与各团支部。\n\n策划和执行主题团日、菁英人才培训等活动，参与人数达百余人。为学院公众号撰写 3 篇新闻稿，累计阅读 227 次。连续三年负责菁英人才培训、评优材料收集及新生与毕业生团组织关系转接。\n\n广告 2601 班新生班级助理\n协助辅导员处理新生入学和班级事务，连续两年参与迎新，负责档案和团员材料收集。'],
['教育背景与荣誉','南京财经大学 · 广告学本科　｜　2024.09 — 2028.06（预计）\nGPA 3.45，专业排名 4/47，前 8.5%。\n主修市场营销学、营销与广告策划、广告文案写作、广告与消费心理学、广告调查与效果研究、数字影像创意和广告视觉传达。\n\n两次获学习优秀二等奖学金，另获素质拓展奖学金、优秀大学生、优秀学生干部、优秀共青团员、校团干部思政大比武优秀奖。'],
['摄影实践与专业技能','独立完成 12 页明孝陵主题画册《金陵明筑》，负责选题、摄影、文案、后期与版式设计。拍摄梅酒、键盘、化妆品及人物肖像，参与 5 天皖南摄影采风。\n\n品牌分析、活动策划、广告文案、新闻稿撰写、摄影与画册设计\nPhotoshop / Illustrator / CET-6']];
$('#cv').innerHTML=cv.map(([t,p],i)=>'<details '+(i<2?'open':'')+'><summary>'+t+'</summary><p>'+p+'</p></details>').join('');
const num=n=>String(n).padStart(2,'0'),img=(n,t,small=true)=>'<img alt="'+t+'" src="a/'+(small?'s':'')+n+'.webp">';
const slides=[[21,1,'STILL LIFE'],[16,5,'LANDSCAPE'],[7,0,'CAMPAIGN']];let slide=0;
function deck(step=0){
 slide=(slide+step+3)%3;
 $('#deck').innerHTML=[2,1,0].map(offset=>{
 let [n,id,t]=slides[(slide+offset)%3];return '<button class="paper" data-id="'+id+'" aria-label="'+projects[id][0]+'">'+img(n,projects[id][0])+'<small>'+t+'<span>↗</span></small></button>'}).join('');
 $('#count').innerHTML=num(slide+1)+' <span>/ 03</span>'
}
deck();$('#prev').onclick=()=>deck(-1);$('#forward').onclick=()=>deck(1);
$('#total').textContent='('+num(projects.length)+')';
function filter(type){
 $('#filters').innerHTML=['全部','平面','摄影','画册'].map(t=>'<button data-type="'+t+'" class="'+(type===t?'on':'')+'" aria-pressed="'+(type===t)+'">'+t+'</button>').join('');
 $('#grid').innerHTML=[0,6,1,2,3,4,5].map(i=>{let [title,kind,tag,ids,bg]=projects[i];
 if(type!=='全部'&&type!==kind)return '';
 const series=kind==='平面';
 const pics=kind==='画册'?img('book2',title):series?ids.map(n=>img(n,title)).join(''):img(ids[0],title);
 return '<button class="card" data-id="'+i+'"><div class="cover '+(series?'series':'')+'" style="background:'+bg+'">'+pics+'</div><div class="caption">'+title+'<span>↗</span></div><div class="meta">'+tag+(kind==='画册'?'　/　12 页':ids.length?'　/　'+num(ids.length)+' 张':'')+'</div></button>'
 }).join('')
}
filter('全部');
let active,at,pages;const detail=$('#detail'),zoom=$('#zoom');
function route(){
 const match=location.hash.match(/^#project-(\d+)$/);
 if(zoom.open)zoom.close();
 if(!match||!projects[+match[1]]){detail.close();$('article').replaceChildren();return}
 active=+match[1];let [title,type,tag,ids,bg,p,related]=projects[active];
 $('article').innerHTML='<div class="meta">'+num(active+1)+'　/　'+tag+'</div><h2>'+title+'</h2><p>'+p+'</p>'+('<div class="gallery '+(type==='摄影'?'photos':'')+'">'+ids.map((n,i)=>'<button data-index="'+i+'">'+img(n,title+' '+(i+1),false)+'</button>').join('')+'</div>')+(related!=null?'<button class="related" data-id="'+related+'">同品牌作品　'+projects[related][0]+' ↗</button>':'');
 if(type==="画册")reader();if(!detail.open)detail.showModal();detail.scrollTop=0
}
function openProject(id){if(detail.open){history.replaceState(history.state,'','#project-'+id);route()}else{history.pushState({fromGrid:true},'','#project-'+id);route()}}
function closeProject(){if(history.state?.fromGrid)history.back();else location.hash='works'}
window.addEventListener('hashchange',route);route();
$('#close').onclick=closeProject;detail.oncancel=e=>{e.preventDefault();closeProject()};$('#next').onclick=()=>openProject([6,2,3,4,5,0,1][active]);
function show(i){let ids=active===6?pages:projects[active][3];at=(i+ids.length)%ids.length;$('#zoom img').src='a/'+ids[at]+'.webp';$('#zoom img').alt=projects[active][0];$('#pos').textContent=num(at+1)+' / '+num(ids.length);if(!zoom.open)zoom.showModal()}
document.onclick=e=>{let btn=e.target.closest('button');if(!btn)return;let {type,id,index}=btn.dataset;if(type)filter(type);if(id!=null)openProject(id);if(index!=null)show(+index)};
$('#exit').onclick=()=>zoom.close();$('#left').onclick=()=>show(at-1);$('#right').onclick=()=>show(at+1);
zoom.onkeydown=e=>{if(e.key==='ArrowRight')show(at+1);if(e.key==='ArrowLeft')show(at-1)};
function swipe(el,fn){let x,y;el.ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY};el.ontouchend=e=>{let dx=x-e.changedTouches[0].clientX;if(Math.abs(dx)>50&&Math.abs(y-e.changedTouches[0].clientY)<45)fn(Math.sign(dx))}}
swipe(zoom,d=>show(at+d));swipe($('#deck'),deck);
$('#copy').onclick=async()=>{const mail='2507193577@qq.com';try{await navigator.clipboard.writeText(mail);$('#copy').textContent='已复制';setTimeout(()=>$('#copy').textContent='复制邮箱',1800)}catch{prompt('复制邮箱地址',mail)}};

function reader(){
 const box=$('.gallery');box.className='reader';
 let single=innerWidth<761,k=0;
 box.innerHTML='<div class="bookbar"><button id="backpage" aria-label="上一页">←</button><span id="pagecount"></span><button id="nextpage" aria-label="下一页">→</button><button id="mode"></button></div><button id="sheet" aria-label="放大画册"></button><div id="thumbs"></div>';
 function turn(n){
 pages=single?Array.from({length:12},(_,i)=>'leaf'+((i+1)%12)):projects[6][3];
 k=(n+pages.length)%pages.length;
 $('#mode').textContent=single?'双页阅读':'单页阅读';
 $('#pagecount').textContent=num(k+1)+' / '+pages.length+(single?' 页':' 组');
 $('#sheet').innerHTML=img(pages[k],'金陵明筑 '+(k+1),false);
 $('#thumbs').innerHTML=pages.map((t,i)=>'<button class="'+(k===i?'chosen':'')+'" data-page="'+i+'">'+img(t,'第 '+(i+1)+' 幅',!single)+'</button>').join('');
 }
 $('#thumbs').onclick=e=>{let b=e.target.closest('button');if(b)turn(+b.dataset.page)};
 $('#backpage').onclick=()=>turn(k-1);$('#nextpage').onclick=()=>turn(k+1);$('#sheet').onclick=()=>show(k);
 $('#mode').onclick=()=>{single=!single;turn(single?Math.max(0,k*2-1):Math.floor((k+1)%12/2))};
 swipe($('#sheet'),d=>turn(k+d));turn(0)
}