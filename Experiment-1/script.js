
const c=document.getElementById('game'),x=c.getContext('2d'),g=20;
let snake=[{x:10,y:10},{x:9,y:10},{x:8,y:10}],dir={x:1,y:0},score=0;
function rnd(){return {x:Math.floor(Math.random()*40),y:Math.floor(Math.random()*30)}}
let fruit=rnd(),poison=rnd();
function occ(p){return snake.some(s=>s.x===p.x&&s.y===p.y)}
function respawn(kind){let p;do{p=rnd()}while(occ(p)||(kind==='fruit'?p.x===poison.x&&p.y===poison.y:p.x===fruit.x&&p.y===fruit.y));return p}
fruit=respawn('fruit');poison=respawn('poison');
document.addEventListener('keydown',e=>{
if(e.key==='ArrowUp'&&dir.y!==1)dir={x:0,y:-1};
if(e.key==='ArrowDown'&&dir.y!==-1)dir={x:0,y:1};
if(e.key==='ArrowLeft'&&dir.x!==1)dir={x:-1,y:0};
if(e.key==='ArrowRight'&&dir.x!==-1)dir={x:1,y:0};
});
function draw(){
 let h={x:snake[0].x+dir.x,y:snake[0].y+dir.y};
 if(h.x<0||h.y<0||h.x>=40||h.y>=30||occ(h)){alert("Game Over! Score:"+score);location.reload();return;}
 snake.unshift(h);
 if(h.x===fruit.x&&h.y===fruit.y){score+=10;fruit=respawn('fruit');}
 else if(h.x===poison.x&&h.y===poison.y){score-=5;if(snake.length>1)snake.pop();snake.pop(); if(snake.length<1)snake=[h]; poison=respawn('poison');}
 else snake.pop();
 x.clearRect(0,0,800,600);
 x.fillStyle='red';x.beginPath();x.arc(fruit.x*g+10,fruit.y*g+10,8,0,7);x.fill();
 x.fillStyle='purple';x.fillRect(poison.x*g+2,poison.y*g+2,16,16);x.strokeStyle='white';x.beginPath();x.moveTo(poison.x*g+4,poison.y*g+4);x.lineTo(poison.x*g+16,poison.y*g+16);x.moveTo(poison.x*g+16,poison.y*g+4);x.lineTo(poison.x*g+4,poison.y*g+16);x.stroke();
 snake.forEach((s,i)=>{x.fillStyle=i?'lime':'green';x.fillRect(s.x*g,s.y*g,18,18);});
 x.fillStyle='white';x.font='20px Arial';x.fillText('Score: '+score,10,20);
}
setInterval(draw,120);
