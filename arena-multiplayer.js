import "./movie-questions.js";
const englishBanks={"animals":[["Which animal has a trunk?","Elephant","Lion","Zebra","Bear"],["Which animal makes honey?","Bee","Ant","Fly","Moth"],["Which animal has stripes?","Zebra","Hippo","Rhino","Elephant"],["Which animal lives in the ocean?","Dolphin","Rabbit","Horse","Cat"]],"colours":[["What colour is a ripe banana?","Yellow","Blue","Purple","Pink"],["How many sides does a triangle have?","3","4","5","6"],["Which shape has no corners?","Circle","Square","Triangle","Rectangle"],["What colour is grass usually?","Green","Red","Purple","Orange"]],"spelling":[["Which spelling is correct?","Apple","Aple","Appel","Appl"],["Which spelling is correct?","School","Scool","Schol","Skool"],["Which spelling is correct?","Friend","Freind","Frend","Freiend"],["Which word rhymes with cat?","Hat","Dog","Sun","Tree"]],"knowledge":[["How many days are in a week?","7","5","6","8"],["Which instrument has keys?","Piano","Drum","Violin","Trumpet"],["Which season follows summer?","Autumn","Spring","Winter","Summer"],["Which ocean is largest?","Pacific","Atlantic","Indian","Arctic"]],"science":[["Which planet is our home?","Earth","Mars","Venus","Jupiter"],["What do plants absorb from sunlight?","Energy","Sand","Salt","Metal"],["Which star is closest to Earth?","Sun","Sirius","Polaris","Vega"],["What gas do humans need to breathe?","Oxygen","Helium","Neon","Argon"]],"logic":[["What comes next: 2, 4, 6, 8?","10","9","11","12"],["Which is the odd one out?","Car","Apple","Pear","Banana"],["What comes next: A, B, C?","D","E","F","G"],["Which is heavier?","1 kg","500 g","200 g","100 g"]]};
function quizBank(category,age){
 const math=Array.from({length:40},(_,i)=>{const a=i%10+1,b=Math.floor(i/10)+2;const hard=age==="10-12",mid=age==="7-9";const n=hard?a*b:mid?a+b+10:a+b;return [hard?a+" × "+b+" = ?":mid?a+" + "+(b+10)+" = ?":a+" + "+b+" = ?",String(n),String(n+1),String(n+2),String(n-1)];});
 const pool=(category==="math"||category==="maths")?math:category==="mixed"?[...Object.values(englishBanks).flat(),...math]:englishBanks[category]||[];
 return pool.map(([question,...answers])=>{const correct=answers[0],options=shuffled(answers);return {question,options,answer:options.indexOf(correct)};});
}
function shuffled(a){const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;}
const QUESTIONS = [
  {
    question: "What is mango in Tamil?",
    options: ["மாம்பழம்", "வாழைப்பழம்", "ஆப்பிள்", "தேங்காய்"],
    answer: 0
  },
  {
    question: "Which letter is the first Tamil vowel?",
    options: ["இ", "உ", "அ", "எ"],
    answer: 2
  },
  {
    question: "What is elephant in Tamil?",
    options: ["புலி", "யானை", "நாய்", "பூனை"],
    answer: 1
  },
  {
    question: "What does அம்மா mean?",
    options: ["Father", "Brother", "Sister", "Mother"],
    answer: 3
  },
  {
    question: "What is water in Tamil?",
    options: ["தண்ணீர்", "பால்", "மரம்", "பூ"],
    answer: 0
  },
{"question":"What is cat in Tamil?","options":["பூனை","நாய்","பால்","மரம்"],"answer":0},
{"question":"What is dog in Tamil?","options":["பால்","நாய்","மரம்","பூ"],"answer":1},
{"question":"What is milk in Tamil?","options":["பூ","மரம்","பால்","மீன்"],"answer":2},
{"question":"What is tree in Tamil?","options":["புலி","பூ","மீன்","மரம்"],"answer":3},
{"question":"What is flower in Tamil?","options":["பூ","மீன்","புலி","வாழைப்பழம்"],"answer":0},
{"question":"What is fish in Tamil?","options":["புலி","மீன்","வாழைப்பழம்","தேங்காய்"],"answer":1},
{"question":"What is tiger in Tamil?","options":["தேங்காய்","வாழைப்பழம்","புலி","வீடு"],"answer":2},
{"question":"What is banana in Tamil?","options":["கல்","தேங்காய்","வீடு","வாழைப்பழம்"],"answer":3},
{"question":"What is coconut in Tamil?","options":["தேங்காய்","வீடு","கல்","சூரியன்"],"answer":0},
{"question":"What is house in Tamil?","options":["கல்","வீடு","சூரியன்","நிலா"],"answer":1},
{"question":"What is stone in Tamil?","options":["நிலா","சூரியன்","கல்","மழை"],"answer":2},
{"question":"What is sun in Tamil?","options":["காற்று","நிலா","மழை","சூரியன்"],"answer":3},
{"question":"What is moon in Tamil?","options":["நிலா","மழை","காற்று","பூனை"],"answer":0},
{"question":"What is rain in Tamil?","options":["காற்று","மழை","பூனை","நாய்"],"answer":1},
{"question":"What is wind in Tamil?","options":["நாய்","பூனை","காற்று","பால்"],"answer":2}
];
function vaultCards(){return ["double","shield","diamond","swap","hack","freeze","magnet","mega","chance","jackpot"].sort(()=>Math.random()-.5).slice(0,3);}
function applyPower(p,players,power,index){const targets=players.filter(t=>t!==p&&t.score>0&&!t.shield);const t=targets.sort((a,b)=>b.score-a.score)[0];const add=n=>p.score=Math.min(1e12,p.score+Math.floor(n));switch(power){case "double":p.mult=2;break;case "mega":p.mult=3;break;case "shield":p.shield=true;break;case "diamond":add(p.score*.25);break;case "jackpot":add(p.score*.5);break;case "chance":p.chance=true;break;case "swap":if(t){[p.score,t.score]=[t.score,p.score]}break;case "freeze":if(t)t.frozenUntil=index+2;break;case "magnet":for(const other of players.filter(t=>t!==p))transferPoints(p,other,.1);break;}return power;}
function streakAward(p,correct){p.streak=correct?(p.streak||0)+1:0;}
function awardPoints(p,index){
  let earned=1000;
  if(index>=6){
    const roll=Math.random();
    if(roll<0.001)earned+=1000000;
    else if(roll<0.004)earned+=500000;
    else if(roll<0.012)earned+=100000;
    else if(roll<0.04)earned+=25000;
    else if(roll<0.12)earned+=5000;
    else if(roll<0.135)earned+=p.score*2;
    else if(roll<0.17)earned+=p.score;
  }
  earned=Math.floor(earned*(p.mult||1)*((p.streak||0)>=15?3:(p.streak||0)>=10?2:(p.streak||0)>=5?1.5:(p.streak||0)>=3?1.25:1));p.mult=1;
  earned=Math.min(earned,Math.max(0,1000000000000-p.score));
  p.score+=earned;return earned;
}
function stealRate(){const r=Math.random();return r<0.65?0.1:r<0.95?0.25:0.5;}
function transferPoints(p,t,rate){if(t.shield){t.shield=false;return 0;}const n=Math.min(Math.floor(t.score*rate),Math.max(0,1000000000000-p.score));t.score-=n;p.score+=n;return n;}
function transferFixed(p,t,amount){if(t.shield){t.shield=false;return 0;}const n=Math.min(amount,t.score,Math.max(0,1000000000000-p.score));t.score-=n;p.score+=n;return n;}
function firstSteal(){return 3+Math.floor(Math.random()*2);}
function unlockSteal(p,index){
  if(index<p.nextSteal)return false;
  p.nextSteal=index+2+Math.floor(Math.random()*3);
  return true;
}


const adjectives=["Sunny","Happy","Cosmic","Swift","Golden","Lucky","Clever","Bright","Magic","Little","Rainbow","Super"];
const animals=["Mango","Panda","Tiger","Koala","Dolphin","Bunny","Otter","Parrot","Turtle","Fox"];
function randomItem(a){return a[Math.floor(Math.random()*a.length)];}
function nickname(used){let n;do{n=randomItem(adjectives)+randomItem(animals)+Math.floor(Math.random()*90+10);}while(used.includes(n));return n;}
function challenge(players,p){const targets=players.filter(t=>t!==p&&t.score>0&&t.secret);if(!targets.length)return null;const target=randomItem(targets);const options=[target.secret];while(options.length<5)options.push(nickname([...players.map(t=>t.secret),...options]));for(let i=4;i>0;i--){const j=Math.floor(Math.random()*(i+1));[options[i],options[j]]=[options[j],options[i]];}return {target:target.secret,options};}

const reply = (data, status = 200) =>
  Response.json(data, {
    status,
    headers: { "Cache-Control": "no-store" }
  });

export class GameRoom {
  constructor(ctx, env) {
    this.ctx = ctx;
  }

  async fetch(request) {
    const path = new URL(request.url).pathname;

    if (path === "/arena-api/room-test") {
      return reply({
        status: "ready",
        message: "Quiz Arena game room"
      });
    }

    let body = {};

    if (request.method === "POST") {
      try {
        body = await request.json();
      } catch {
        body = {};
      }
    }

    if (!body || typeof body !== "object") {
      return reply({ error: "Invalid request" }, 400);
    }

    return this.ctx.blockConcurrencyWhile(async () => {
      let room = await this.ctx.storage.get("room");

      if (room && room.expires < Date.now()) {
        await this.ctx.storage.deleteAll();
        room = null;
      }

      if (path === "/create") {
        if (room) {
          return reply({ error: "Code occupied" }, 409);
        }

        room = {
          host: crypto.randomUUID(),
          players: [],
          status: "waiting",
          questionIndex: 0,
          expires: Date.now() + 7200000
        };

        await this.ctx.storage.put("room", room);
        await this.ctx.storage.setAlarm(room.expires);

        return reply({ host: room.host });
      }

      if (!room) {
        return reply({ error: "Room not found" }, 404);
      }

      // Enforce the persisted deadline before any scoring or host action.
      if (room.status === "playing" && Number.isFinite(room.endsAt) && Date.now() >= room.endsAt) {
        room.status = "finished";
        await this.ctx.storage.put("room", room);
      }

      if (path === "/join") {
        if (room.status !== "waiting") {
          return reply({ error: "Game already started" }, 409);
        }

        if (room.players.length >= 10) {
          return reply({ error: "Room is full" }, 409);
        }

        const used=room.players.map(p=>p.secret);
        const secret=typeof body.nickname==="string"?body.nickname.trim():"";
        if(!/^[A-Za-z0-9][A-Za-z0-9 _-]{1,19}$/.test(secret)||used.some(n=>String(n).toLowerCase()===secret.toLowerCase()))return reply({error:"Choose a unique nickname of 2–20 letters, numbers, spaces, underscores or hyphens."},400);
        const player = {
          secret,
          avatar: Number.isInteger(body.avatar)&&body.avatar>=0&&body.avatar<24?body.avatar:0,
          id: crypto.randomUUID(),
          name: "Explorer " + (room.players.length + 1),
          score: 0,
          answered: -1,
          nextSteal: firstSteal()
        };

        room.players.push(player);
        await this.ctx.storage.put("room", room);

        return reply({ player: {id:player.id,name:player.name,avatar:player.avatar,score:player.score,answered:player.answered} });
      }

      if (path === "/start") {
        if (body.host !== room.host) {
          return reply({ error: "Host only" }, 403);
        }

        if (room.status !== "waiting") {
          return reply({ error: "Game already started" }, 409);
        }

        if (!room.players.length) {
          return reply({ error: "Wait for players" }, 400);
        }

        room.questions=body.category==="movies"?shuffled(globalThis.KYY_MOVIE_QUESTIONS.filter(q=>{const movies=Array.isArray(body.movies)?body.movies:[body.movie||"all"];return (movies.includes("all")||movies.includes(q.movie))&&(!body.level||body.level==="all"||q.level===body.level);})).slice(0,body.length==="all"?undefined:([10,20,30,50,120].includes(Number(body.length))?Number(body.length):120)).map(q=>{const order=shuffled(q.options.map((_,i)=>i));return {movie:q.movie,question:q.q,options:order.map(i=>q.options[i]),answer:order.indexOf(q.answer)};}):body.category&&body.category!=="tamil"?shuffled(quizBank(body.category,body.age)).slice(0,[20,30,50].includes(Number(body.length))?Number(body.length):30):QUESTIONS;
        room.category=body.category;room.quizTitle=body.category==="movies"?(Array.isArray(body.movies)&&body.movies.length>1?"Mixed Movies":String(body.movie||"All movies").slice(0,100)):"";
        if(!room.questions.length)return reply({error:"Unknown quiz"},400);
        room.status = "playing";
        // Movie quizzes retain their question-count format.
        if (room.category !== "movies") room.endsAt = Date.now() + 300000 + Math.floor(Math.random()*300001);
        room.questionOrder = shuffled(room.questions.map((_,i)=>i));
        room.questionIndex = 0;

        await this.ctx.storage.put("room", room);

        return reply({ status: "playing" });
      }

      if (path === "/answer") {
        if (room.status !== "playing") {
          return reply({ error: "Game not active" }, 409);
        }

        const player = room.players.find(
          p => p.id === body.playerId
        );

        if (!player) {
          return reply({ error: "Invalid player" }, 403);
        }

        if (body.questionIndex !== room.questionIndex) {
          return reply({ error: "Question has changed" }, 409);
        }

        if (player.answered === room.questionIndex) {
          return reply({ error: "Already answered" }, 409);
        }

        const q = (room.questions||QUESTIONS)[room.questionOrder?.[room.questionIndex] ?? room.questionIndex];

        if (!Number.isInteger(body.answer) ||
            body.answer < 0 ||
            body.answer >= q.options.length) {
          return reply({ error: "Invalid answer" }, 400);
        }

        const correct = body.answer === q.answer;
        if(!correct&&player.chance){player.chance=false;await this.ctx.storage.put("room",room);return reply({retry:true,score:player.score});}
        streakAward(player,correct);player.vault=null;
        if (!Number.isInteger(player.nextSteal)) player.nextSteal=firstSteal();

        let earned=0;
        if (correct) {
          earned=awardPoints(player,room.questionIndex);
          player.stealQuestion=-1;if((player.frozenUntil??-1)<room.questionIndex&&unlockSteal(player,room.questionIndex))player.vault={index:room.questionIndex,cards:vaultCards()};
        }

        player.hack=player.stealQuestion===room.questionIndex?challenge(room.players,player):null;
        if(!player.hack)player.stealQuestion=-1;
        if(player.hack){player.stealRate=stealRate();player.stealFixed=Math.random()<0.35?500:0;}
        player.answered = room.questionIndex;

        await this.ctx.storage.put("room", room);

        return reply({
          vault:!!player.vault,streak:player.streak,correct, earned, options:player.hack?.options||[], stealRate: player.stealQuestion===room.questionIndex?player.stealRate:null,
          stealFixed: player.hack?player.stealFixed:0,
          canSteal: correct && player.stealQuestion === room.questionIndex,
          score: player.score
        });
      }

      if(path==="/power"){
        const p=room.players.find(p=>p.id===body.playerId);
        if(room.status!=="playing"||body.questionIndex!==room.questionIndex||!p||p.vault?.index!==room.questionIndex||!Number.isInteger(body.choice)||body.choice<0||body.choice>2)return reply({error:"No available vault"},409);
        const power=p.vault.cards[body.choice];p.vault=null;
        if(power==="hack"){p.hack=challenge(room.players,p);if(p.hack){p.stealQuestion=room.questionIndex;p.stealRate=stealRate();p.stealFixed=0;}}
        else applyPower(p,room.players,power,room.questionIndex);
        await this.ctx.storage.put("room",room);
        return reply({power,score:p.score,options:p.hack?.options||[],stealRate:p.stealRate,canSteal:!!p.hack});
      }
      if (path === "/steal") {
        if (room.status !== "playing" || body.questionIndex !== room.questionIndex)
          return reply({ error: "Question has changed" }, 409);
        const player = room.players.find(p => p.id === body.playerId);
        if (!player) return reply({ error: "Invalid player" }, 403);
        if (player.answered !== room.questionIndex || player.stealQuestion !== room.questionIndex)
          return reply({ error: "No available reward" }, 409);
        if(!player.hack || !player.hack.options.includes(body.guess))return reply({error:"Invalid guess"},400);
        const correct=body.guess===player.hack.target;
        const target=room.players.find(p=>p!==player&&p.secret===player.hack.target);
        const stolen=correct&&target?(player.stealFixed?transferFixed(player,target,player.stealFixed):transferPoints(player,target,player.stealRate||0.1)):0;
        player.stealQuestion=-1;player.hack=null;
        await this.ctx.storage.put("room",room);
        return reply({correct,stolen,score:player.score});
      }

      if (path === "/next") {
        if (body.host !== room.host) {
          return reply({ error: "Host only" }, 403);
        }

        if (room.status !== "playing") {
          return reply({ error: "Game not active" }, 409);
        }

        if (body.questionIndex !== room.questionIndex) {
          return reply({ error: "Question has changed" }, 409);
        }

        room.questionIndex++;

        if (room.questionIndex >= (room.questions||QUESTIONS).length) {
          room.status = "finished";
        }

        await this.ctx.storage.put("room", room);

        return reply({ status: room.status });
      }

      if (path === "/state") {
        const index = room.questionIndex ?? 0;
        const q = room.status === "playing"
          ? (room.questions||QUESTIONS)[room.questionOrder?.[index] ?? index]
          : null;

        return reply({
          status: room.status,
          category: room.category,
          quizTitle: room.quizTitle,
          finalSeconds: room.status === "playing" && Number.isFinite(room.endsAt) && room.endsAt-Date.now() <= 60000 ? Math.max(0,Math.ceil((room.endsAt-Date.now())/1000)) : null,
          questionIndex: index,
          totalQuestions: (room.questions||QUESTIONS).length,
          question: q ? {
            question: q.question,
            movie: q.movie||null,
            options: q.options
          } : null,
          players: room.players.map(p => ({
            name: p.name,
            avatar: p.avatar,
            frozen: Number.isInteger(p.frozenUntil)&&p.frozenUntil>=index,
            score: p.score,
            answered: p.answered === index
          })).sort((a, b) => b.score - a.score)
        });
      }

      return reply({ error: "Not found" }, 404);
    });
  }

  async alarm() {
    await this.ctx.storage.deleteAll();
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

    if (path === "/arena-api/status") {
      return reply({
        name: "Quiz Arena",
        status: "online",
        version: "4.0"
      });
    }

    if (path === "/arena-api/room-test") {
      return env.ROOMS.get(
        env.ROOMS.idFromName("test")
      ).fetch(request);
    }

    if (path === "/arena-api/create" &&
        request.method === "POST") {
      for (let i = 0; i < 10; i++) {
        const random = crypto.getRandomValues(
          new Uint32Array(1)
        )[0];

        const code = String(
          100000 + random % 900000
        );

        const room = env.ROOMS.get(
          env.ROOMS.idFromName(code)
        );

        const result = await room.fetch(
          "https://room/create",
          { method: "POST" }
        );

        if (result.ok) {
          const data = await result.json();
          return reply({ code, host: data.host });
        }
      }

      return reply({
        error: "Please try again"
      }, 503);
    }

    const match = path.match(
      /^\/arena-api\/room\/(\d{6})\/(join|state|start|answer|next|steal|power)$/
    );

    if (match) {
      const [, code, action] = match;

      const method = action === "state"
        ? "GET" : "POST";

      if (request.method !== method) {
        return reply({
          error: "Method not allowed"
        }, 405);
      }

      const room = env.ROOMS.get(
        env.ROOMS.idFromName(code)
      );

      return room.fetch(
        new Request("https://room/" + action, request)
      );
    }

    return env.ASSETS.fetch(request);
  }
};
