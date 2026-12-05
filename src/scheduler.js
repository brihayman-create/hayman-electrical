// Conservative, configurable review intervals; not a clinical intervention.
const DAY=86400000;
export function record(previous={},correct=false,usedHint=false,extraRepetition=true,now=Date.now()){
 const streak=correct&&!usedHint?(previous.streak||0)+1:0;
 const intervals=extraRepetition?[1,1,3,7,14,30,60,90]:[1,3,7,14,30,60,90];
 const days=correct&&!usedHint?intervals[Math.min(streak-1,intervals.length-1)]:1;
 return {attempts:(previous.attempts||0)+1,correct:(previous.correct||0)+(correct?1:0),streak,lastAt:now,nextAt:now+days*DAY,lastCorrect:correct,lastHint:usedHint};
}
export function dueQuestions(questions,results,now=Date.now()){
 return [...questions].sort((a,b)=>{
 const x=results[a.id],y=results[b.id];
 const score=r=>!r?0:r.nextAt<=now?1:2;
 return score(x)-score(y)||((x?.nextAt||0)-(y?.nextAt||0));
 });
}
export function dueCount(questions,results,now=Date.now()){return questions.filter(q=>!results[q.id]||results[q.id].nextAt<=now).length}
