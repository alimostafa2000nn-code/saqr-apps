import { register as registerLoader } from 'node:module';
registerLoader('/home/sandbox/saqr/tests/json-loader.mjs', 'file:///home/sandbox/saqr/x.mjs');
const M = await import('/home/sandbox/saqr/src/modules/modes.js');
const api = M.init({});
const out={};
M.start({mode:'classic',playerCount:16,botCount:15,countdown:0});
let st=api.state();
out.start={phase:st.phase,teams:st.teams.length,players:st.players.length,timeLeft:st.timeLeft};
try{const c=api.config();out.cfg={timeMinutes:c.timeMinutes,playerCount:c.playerCount,teamCount:c.teamCount,squadSize:c.squadSize,teams:c.teams};}catch(e){out.cfg='E '+e.message}
const t0=performance.now();
for(let i=0;i<40;i++) api.update(0.05,t0+i*50);
st=api.state();
out.after2s={phase:st.phase,alive:st.teams.map(t=>t.alive),timeLeft:st.timeLeft,result:st.result?st.result.rank:null};
for(let i=0;i<3600;i++) api.update(0.05,t0+2000+i*50);
st=api.state();
out.after3min={phase:st.phase,timeLeft:st.timeLeft,result:st.result?st.result.rank:null};
console.log(JSON.stringify(out));
