
import * as THREE from 'three';
import { E, scene, seg, renderer } from './engine.js';
import { makeChar, walk, setPose } from './rig.js';
import { build } from './shots.js';

const material = (color, emissive = 0) => new THREE.MeshStandardMaterial({ color, emissive, roughness: .73 });
const stone = material(0x405776), trim = material(0x879cb2), black = material(0x111b30);
const gold = material(0xc47d30, 0x3f2105), blue = material(0x68e5ff, 0x128bc5);
const purple = material(0x633d79), wood = material(0x55362e);
const place = (parent, geometry, mat, x, y, z) => {
  const mesh = new THREE.Mesh(geometry, mat);
  mesh.position.set(x, y, z);
  mesh.castShadow = mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
};
const block = (parent, mat, x, y, z, w, h, d) => place(parent, new THREE.BoxGeometry(w,h,d), mat,x,y,z);
const ring = (parent, mat, r, width, x, y, z) => place(parent, new THREE.TorusGeometry(r,width,10,50), mat,x,y,z);
const cylinder = (parent, mat, top, bottom, h, x, y, z, sides = 24) =>
  place(parent, new THREE.CylinderGeometry(top,bottom,h,sides),mat,x,y,z);
const group = parent => { const g = new THREE.Group(); parent.add(g); return g; };
const label = (parent, text, width, height, x,y,z) => {
  const canvas = document.createElement('canvas');
  canvas.width = 256; canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#131b2e'; ctx.fillRect(0,0,256,128);
  ctx.strokeStyle = '#dbaf65'; ctx.lineWidth = 8; ctx.strokeRect(5,5,246,118);
  ctx.fillStyle = '#ffe6aa'; ctx.font = 'bold 72px sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text,128,66,225);
  const map = new THREE.CanvasTexture(canvas); map.colorSpace = THREE.SRGBColorSpace;
  return place(parent,new THREE.PlaneGeometry(width,height),new THREE.MeshBasicMaterial({map}),x,y,z);
};
const line = (parent, mat, a, b, radius) => {
  const start = new THREE.Vector3(...a), end = new THREE.Vector3(...b);
  const center = start.clone().lerp(end,.5);
  const mesh = cylinder(parent,mat,radius,radius,start.distanceTo(end),...center,7);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),end.sub(start).normalize());
  return mesh;
};

function makeSets() {
  const sets = Object.fromEntries(['town_square','castle_gate','cave','magic_hall','arena','throne_room'].map(n => [n,group(scene)]));
  const square = sets.town_square;
  for (const x of [-5.7,5.7]) {
    E.solid('town house',block(square,wood,x,2.2,-5,3.7,4.4,4.4));
    block(square,trim,x,1.55,-2.77,1.67,3.1,.12);
    const roof = cylinder(square,purple,0,3.3,2.7,x,5.72,-5,4); roof.rotation.y = Math.PI/4;
    block(square,gold,x,2.5,-2.76,.85,1.2,.08);
  }
  const bystanders = [-3.8,0,3.8].map((x,i) => {
    const person = makeChar('townsperson'+i,{shirt:[0x8a5a9a,0x576aab,0xa66a43][i]});
    square.add(person.obj); person.obj.scale.setScalar(.73);
    person.obj.position.set(x,0,-3.75); person.face({mood:'happy'});
    return person;
  });
  const gate = sets.castle_gate;
  block(gate,black,0,4.4,-9.4,5.8,8.8,.45);
  for (let i=-3;i<=3;i++) block(gate,trim,i*.78,4.2,-9.05,.13,8.3,.18);
  const gateBell = cylinder(gate,gold,.72,1.37,1.6,0,7.7,-8.5);
  label(gate,'XIII',1.3,.65,0,7.75,-7.29);
  const cave = sets.cave;
  const caveStone = material(0x273d55);
  E.solid('well chamber back',block(cave,caveStone,0,4.6,-9.2,17,9.2,1.25));
  for (const x of [-5,5]) {
    block(cave,stone,x,4.4,-8.3,1.1,8.8,.7);
    for (let i=0;i<5;i++) {
      const slab = block(cave,trim,x*.64+(i%2)*.34,7.7-i*.59,-8.53,.82+i*.24,.89,.6);
      slab.rotation.z=x*.071;
    }
  }
  const well = cylinder(cave,stone,2,2,1.65,0,.825,-3.75,12);
  E.solid('well base',well);
  ring(cave,trim,1.67,.22,0,1.59,-4).rotation.x = Math.PI/2;
  cylinder(cave,black,1.49,1.49,.06,0,1.65,-4);
  for (const x of [-4.8,4.8]) {
    block(cave,wood,x,2.2,-5.1,.22,4.4,.22);
    block(cave,blue,x,3.82,-4.92,.52,.87,.43);
  }
  const hall = sets.magic_hall;
  E.solid('training hall back',block(hall,black,0,4.8,-9.2,16,9.6,1));
  for (const x of [-3.55,0,3.55]) {
    block(hall,trim,x,5.15,-8.54,1.87,7.1,.25);
    block(hall,stone,x,5.15,-8.37,1.57,6.8,.19);
    for (let n=0;n<3;n++) ring(hall,blue,.29+n*.14,.024,x,5.55,-8.24);
  }
  for (const x of [-6.1,6.1]) {
    for (const z of [-3.6,-7.2]) {
      const pillar = cylinder(hall,stone,.46,.72,7.4,x,3.7,z,8);
      E.solid('training hall pillar',pillar);
      block(hall,trim,x,7.15,z,1.7,.4,1.7);
    }
  }
  const roof = group(hall);
  roof.position.set(0,6.2,-2.8);
  block(roof,stone,0,0,0,5.1,.84,2.6);
  block(roof,trim,0,-.24,1.32,5.33,.23,.12);
  for (let i=-2;i<=2;i++) block(roof,trim,i,0,1.33,.045,.75,.16);
  const arena = sets.arena;
  const spectators = [];
  const coats = [0x6591a8, 0x933ca4, 0xb75b3a, 0x496f52, 0xca9a54, 0x425389];
  const skin = [0xebba8e, 0xbc815a, 0x85553d, 0xd79a64, 0x643c2d];
  const hair = [0x281b17, 0x7b4429, 0x211d24, 0xd9b179, 0xaaa0a2];
  for (let row = 0; row < 3; row++) {
    const riser = block(arena,stone,0,.34+row*.63,-6.3-row,18,.67+row*1.2,1.04);
    const top = riser.position.y + riser.geometry.parameters.height / 2;
    for (let column = -4; column <= 4; column++) {
      const index = spectators.length;
      const person = makeChar('spectator'+index, {
        shirt:coats[(index+row)%coats.length], skin:skin[(index*3+row)%skin.length],
        hair:hair[(index+2*row)%hair.length], faceScale:.25
      });
      const x = column*1.68 + (row%2 ? .56 : -.16);
      const yaw = -x*.046;
      person.obj.position.set(x,top,-6.3-row);
      person.obj.scale.setScalar(.34 + index%3*.017);
      arena.add(person.obj);
      if (index%7===2) {
        cylinder(person.J.Head,wood,.39,.54,.38,0,1.53,-.08,12);
        cylinder(person.J.Head,wood,.68,.68,.09,0,1.38,-.08,16);
      }
      const badge = block(person.J.Torso,blue,0,1.14,.535,.27,.25,.05);
      spectators.push({person,badge,yaw,faceKey:''});
    }
  }
  const split = group(arena);
  const scar = new THREE.Shape();
  scar.moveTo(1,-3.9); scar.lineTo(.4,-2.75); scar.lineTo(1.13,-1.64); scar.lineTo(.82,-.65);
  scar.lineTo(1.4,1.8); scar.lineTo(-.55,1.43); scar.lineTo(-.21,.27); scar.lineTo(-1.28,-1.15);
  scar.lineTo(-.69,-2.37); scar.lineTo(-1.15,-3.32); scar.closePath();
  const fissure=place(split,new THREE.ShapeGeometry(scar),new THREE.MeshBasicMaterial({color:0x080b1a,side:THREE.DoubleSide}),0,.046,-.2);
  fissure.rotation.x=Math.PI/2; fissure.castShadow=fissure.receiveShadow=false;
  for (let i=0;i<7;i++) {
    const x = i%2 ? 1 : -1, z = -3.5+i*.72;
    line(split,gold,[x*.46,.06,z],[x*(1.15+i*.092),.07,z-.65],.045);
  }
  const fragments = Array.from({length:9},(_,i) => place(split,new THREE.DodecahedronGeometry(.19+i%3*.11),trim,0,0,0));

  const throneRoom = sets.throne_room;
  const opening = block(throneRoom,black,0,1.65,-5.35,4.55,3.3,.3);
  for (const x of [-2.38,2.38]) {
    block(throneRoom,trim,x,1.65,-5.27,.48,3.3,.72);
    block(throneRoom,stone,x,3.85,-6.15,1.2,1.2,2.4);
  }
  block(throneRoom,trim,0,3.36,-5.33,5.15,.32,.8);
  block(throneRoom,stone,0,.25,-7.3,8,.5,3.6);
  block(throneRoom,purple,0,3.65,-6.66,3.9,.32,2.4);
  block(throneRoom,purple,0,4.94,-7.72,3.9,2.7,.52);
  for (const x of [-2.02,2.02]) {
    block(throneRoom,gold,x,4.96,-7.4,.23,2.85,.45);
    block(throneRoom,trim,x,3.99,-6.42,.38,.42,2.85);
  }
  const door = block(throneRoom,trim,0,1.63,-5.13,4.35,3.12,.14);
  const bell = group(throneRoom);
  bell.position.set(1.05,7.34,-3.7);
  cylinder(bell,gold,.84,1.41,1.51,0,0,0);
  cylinder(bell,gold,1.42,1.53,.31,0,-.78,0);
  place(bell,new THREE.SphereGeometry(.21,16,12),trim,0,-1.22,0);
  label(bell,'XIII',1.23,.61,0,0,1.2);
  block(throneRoom,wood,1.05,8.46,-4.14,7.2,.42,.98);
  const strike = group(throneRoom);
  for (const x of [-1,1]) {
    line(strike,blue,[1.05+x*.8,7.35,-3.5],[1.05+x*1.91,6.23,-3.24],.048);
    line(strike,blue,[1.05+x*1.91,6.23,-3.24],[1.05+x*1.53,5.95,-3.19],.051);
    line(strike,blue,[1.05+x*1.53,5.95,-3.19],[1.05+x*2.38,4.63,-3.08],.042);
  }
  const pulse = ring(throneRoom,blue,1.35,.042,1.05,6.95,-3.2);
  const shadow = group(throneRoom);
  const shade = material(0x212132);
  block(shadow,shade,0,1.37,-5.02,1.24,1.77,.46);
  cylinder(shadow,shade,.51,.54,.78,0,2.56,-4.78);
  for (const x of [-.17,.17]) block(shadow,blue,x,2.62,-4.30,.12,.09,.05);
  return {sets,gateBell,roof,split,fragments,door,opening,bell,pulse,shadow,bystanders,spectators,strike};
}

const actions = {
  walk: t => walk(t*7,.55),
  reach: () => ({RightArm:[-1.3,0,-.21]}),
  laugh: t => ({Torso:[-.09+Math.sin(t*12)*.06,0,0],LeftArm:[-.65,0,.2]}),
  recoil: t => ({Torso:[-.26* Math.exp(-t*2),0,0]}),
  point: t => ({RightArm:[-1.25-Math.sin(t*3)*.12,0,-.17]}),
  train: t => ({RightArm:[-1.2-Math.sin(t*5)*.3,0,-.2]}),
  guard: t => ({RightArm:[-1.6-Math.sin(t*5)*.22,0,-.2]})
};
const cameras = {
  push_in:[.65,4.4,10,3.6,46,1.1], close:[.38,4.15,6.7,3.65,46,.36],
  low_angle:[.52,2.45,9.6,3.6,48,.72], orbit:[1.2,4.9,10.5,3.47,51,.49],
  high_angle:[.38,7,10.6,3.4,47,.41], track:[1.2,4.3,11.3,3.5,48,.36],
  wide:[.36,5.35,14,3.85,51,.81]
};
const nick = {shocked:'shock',smug:'smirk',neutral:'calm'};
const normalize = s => s.toLowerCase().replace(/[^a-z0-9']/g,'');
function makeTimeline(plan, words, voiceDuration) {
  let wordIndex = 0;
  return plan.map((row,i) => {
    const tokens = row.say.split(/\s+/);
    const lineWords = words.slice(wordIndex,wordIndex+tokens.length);
    if (tokens.some((token,j) => normalize(token) !== normalize(lineWords[j]?.word ?? ''))) {
      throw new Error('Voice words differ from shot plan at shot '+(i+1));
    }
    wordIndex += tokens.length;
    const visualCues = {5:'rang',6:'grabbed',10:'stone',13:'lit',14:'died',15:'listened',16:'spark',17:'moved',18:'roof',20:'split',23:'stopped',24:'grabbed',25:'dark',26:'thirteen',27:'opened',30:'ring'};
    const cue = lineWords.find(w => normalize(w.word) === (visualCues[i+1] ?? row.cue_word));
    return { ...row, lineWords, start:i===0?0:lineWords[0].start,
      cue:cue?.start ?? lineWords[Math.floor(lineWords.length*.42)].start,
      end:words[wordIndex]?.start ?? voiceDuration };
  });
}

export function buildBell(plan, words, duration) {
  const { hero, rival:brother, at, mood, shot, torches } = build();
  E.shots.length = 0;
  const mentor = E.actor(makeChar('mentor',{shirt:0x735434,hair:0xa4a4ae}));
  const sentinel = E.actor(makeChar('sentinel',{shirt:0x171d31,skin:0x9a839d,hair:0x2e182d,iris:'#1bb9ce'}));
  const cast = {hero, brother, mentor,sentinel}; renderer.localClippingEnabled = true; const pitPlane = new THREE.Plane(new THREE.Vector3(0,1,0),-.018); brother.obj.traverse(mesh => { if (mesh.isMesh) { mesh.material.clippingPlanes = [pitPlane]; mesh.material.clipShadows = true; } });
  const heroBadge = [
    label(hero.J.Torso,'1',.53,.35,0,1.17,.512),
    label(hero.J.Torso,'13',.53,.35,0,1.17,.512)
  ];
  const brotherBadge = label(brother.J.Torso,'500',.72,.39,0,1.19,.512);
  const sets = makeSets();
  const fx = group(scene);
  const stoneGem = place(fx,new THREE.OctahedronGeometry(.36),blue,0,0,0);
  const sparks = Array.from({length:12},() => place(fx,new THREE.OctahedronGeometry(.11),gold,0,0,0));
  const shield = ring(fx,blue,1.3,.06,0,0,0);
  const energy = new THREE.PointLight(0x55ceff,0,9,2); scene.add(energy);
  const townLight = new THREE.DirectionalLight(0xffd9a9,0); townLight.position.set(-4,9,10); scene.add(townLight);
  const rows = makeTimeline(plan,words,duration);
  E.DURATION = duration;
  for (const [i,row] of rows.entries()) {
    const flashForward = i===0, location = flashForward?'throne_room':row.set;
    const characters = flashForward || i===29 ? [{id:'hero',face:'scared',action:'recoil'}] :
      i===12 || i===28 ? row.characters.slice(0,1) : row.characters;
    shot(row.start,row.end,i===24?[]:characters.map(ch => cast[ch.id].name),i===24?[]:[cast[characters[0].id].name],(lt,t) => {
      const f = seg(t,row.start,row.end);
      const beat = flashForward?1:seg(t,row.cue,row.cue+.26);
      for (const [name,set] of Object.entries(sets.sets)) set.visible = name===location;
      const day = location==='town_square';
      scene.background.setHex(day?0x577695:0x192951);
      scene.fog.color.setHex(day?0x536e96:0x273858);
      townLight.intensity = day?.95:0;
      heroBadge[0].visible = i<25 || i===25 && !beat;
      heroBadge[1].visible = !heroBadge[0].visible;
      brotherBadge.visible = i<24;
      const dual = characters.length>1;
      for (const [j,ch] of characters.entries()) {
        const actor = cast[ch.id], side = (j?1:-1);
        const linked = i===5 || i===23;
        const x = dual?side*(linked?2.19:1.83):flashForward||i===29?-.84:i===26?-1.4:0;
        at(actor,x+(ch.action==='walk'?.85*(f-.5):0),linked?0:j?-.85:(flashForward?1.05:i===19||i===20?-1.75:i===27?-2.55:0),dual?(linked?0:-side*.26):.12);
        const action = linked ? () => j===0 ? {LeftArm:[-.17,0,.42*beat-.25]} :
          {RightArm:[-.17,0,.25-.42*beat]} : actions[ch.action];
        mood(actor,linked?'brave':i===8&&j===0?'scared':nick[ch.face]??ch.face,lt,action?.(lt)??{},ch.id==='sentinel'?.48*Math.abs(Math.sin(lt*17)):0);
        if (i===19 || i===20) {
          actor.obj.position.y = i===19?-.96*beat:-.96;
          actor.J.Torso.rotation.x = i===19?.52*beat:.38+.1*Math.sin(lt*9);
        } else actor.obj.scale.setScalar(1);
      }

      torches[1].f.obj.visible = location==='castle_gate';
      torches[1].L.intensity *= location==='castle_gate'?1:0;
      sets.bystanders.forEach(person => { person.face({mood:'happy',talk:.5*Math.sin(lt*13)**2}); person.J.Torso.rotation.x=.11*Math.sin(lt*11); });
      if (location==='arena') {
        const blackout = i>=25 || (i===24 && beat>.01);
        sets.spectators.forEach((spectator,index) => {
          const {person,badge,yaw} = spectator;
          const phase = t*(1.8+index%4*.22) + index*1.89;
          const react = i===19 ? seg(t,row.cue+index%5*.045,row.cue+.29) :
            i<=22 ? 1 : i===23 ? 1-beat*.75 : blackout ? .75 : .18;
          const hand = index%3===0 ? 'LeftArm' : 'RightArm';
          const lift = react*(.35+index%4*.13) + .12*Math.sin(phase*2);
          const yawShift = Math.sin(phase*.7)*.08;
          person.obj.rotation.y = yaw+yawShift;
          setPose(person,{
            Torso:[.09*Math.sin(phase)+react*.07,0,.045*Math.sin(phase*.8)],
            Head:[(i===19||i===20 ? .16 : -.07)+.08*Math.sin(phase),yawShift*2,0],
            [hand]:[-lift,0,hand==='LeftArm'?.11:-.11]
          });
          const expression = react>.55 ? (index%3===0 ? 'scared' : 'shock') :
            i===23 && index%3!==1 ? 'happy' : index%4===0 ? 'smirk' : 'calm';
          const blink = (t + index*.43)%3.2<.105 ? 1 : 0;
          const faceKey = expression+blink;
          if (faceKey!==spectator.faceKey) {
            person.face({mood:expression,blink});
            spectator.faceKey=faceKey;
          }
          badge.material = blackout ? black : blue;
        });
      }
      sets.gateBell.rotation.z = i===4?.18*Math.sin(lt*13):0;
      sets.roof.visible = i===17;
      sets.split.visible = (i===19 && beat>.005) || i>=20 && i<=25;
      sets.split.scale.x = i===19 ? .28+.72*beat : 1;
      sets.fragments.forEach((rock,j) => {
        const motion = i===19 || i===20 ? beat*(1-.42*f):0;
        rock.visible = motion>.001;
        rock.position.set(Math.cos(j*2.4)*(1+motion*1.6),.2+motion*(.9+j%4*.41),-2.4+Math.sin(j*2.4)*1.75);
        rock.rotation.set(j+lt,lt*.7,j*2);
      });
      const revealed = flashForward || i>26 ? 1 : i===26 ? beat : 0;
      sets.door.position.y = 1.63-3.26*revealed;
      sets.strike.visible = flashForward || i===29 && beat>.18;
      sets.strike.scale.z = 1+.035*Math.sin(lt*12);
      sets.opening.visible = location==='throne_room';
      sets.shadow.visible = flashForward || (i===26 || i===29) && revealed>.68;
      const toll = flashForward || i===29;
      sets.bell.rotation.z = toll ? Math.cos(lt*9)*.21*beat:0;
      sets.pulse.visible = toll && beat>.01;
      sets.pulse.scale.setScalar(1+.34*(flashForward ? f : beat*f));

      const magic = (i>=9&&i<=17&&i!==11) || (i>=21&&i<=25&&i!==24);
      const source = i===9||i===10 ? mentor:hero;
      const p = magic ? source.tipPos().lerp(source.obj.position, i===12 || i===14 ? .35 : .12).add(new THREE.Vector3(0,.62,.28)) : new THREE.Vector3(1.05,6.7,-3.3);
      fx.position.copy(p);
      const sparkCount = i===13 ? (beat<.6?1:0) : i===14||i===15?1:i===16?7:12;
      stoneGem.visible = magic && (i===9 || i===10 || i===12);
      stoneGem.rotation.y = lt*1.6;
      sparks.forEach((spark,j) => {
        spark.visible = magic && j<sparkCount && i!==9 && i!==10 && (beat>.03 || i===13);
        const angle = lt*2.4+j*2.4, radius = sparkCount===1?.12:.42+(j%4)*.24;
        spark.position.set(Math.cos(angle)*radius,.28+(j%5)*.19+Math.sin(angle)*.12,Math.sin(angle)*radius);
      });
      shield.visible = [17,22].includes(i);
      shield.rotation.set(i===17?-Math.PI/2:0,0,0);
      if (i===17) { shield.position.set(-p.x,5.38-p.y,-2.6-p.z); sets.roof.position.y=6.38-.36*beat; }
      else shield.position.set(0,0,0);
      energy.position.copy(p);
      energy.intensity = toll?12:magic?(i===13?8*(1-beat):5+beat*9):0;

      const [offset,height,distance,aim,fov,push] = cameras[row.camera];
      if (flashForward || i===29) {
        E.place([.18,4.65,12.2-f*.65],[.05,4.25,-.55],54);
      } else if (i===24) { E.place([2.26,2.74,-1.23-f*.45],[2.61,2.77,-6.75],48);
      } else if (i===26) {
        E.place([.8,5.8,11.4-f*.5],[0,3.9,-1.7],54);
      } else if (i===8) {
        E.place([.55,8.5,11.8-f*.6],[0,3.05,-1.3],54);
      } else if (i===22) {
        E.place([-.58,4.7,12.75-f*.4],[-.63,3.4,-.25],54);
      } else if (i===4) {
        E.place([.3,4.45,13.5-f*.5],[0,4.8,-2.5],51);
      } else if (i===17) {
        E.place([.25,3.05,11-f*.45],[0,4.05,-1.15],49);
      } else {
        const framing = dual ? Math.max(distance,13.2) : distance;
        const x = row.camera==='orbit' ? offset-f*2.25 : offset-f*.32;
        E.place([x,height,framing-f*push],[dual?-.2:0,aim,-.1],dual?Math.max(fov,49):fov);
      }
    }, {empty: i===24, pit: i===19 || i===20 ? ["rival"] : []});
  }
  return rows.map(({say,start,end,cue})=>({say,start,end,cue}));
}
