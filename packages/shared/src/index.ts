export const BUCKETS = ['0-5','6-10','11+'] as const;
export type PredictionBucket = typeof BUCKETS[number];
export type Role = 'fan'|'admin';
export interface Ball { id:string; matchId:string; seq:number; innings:number; over:number; ball:number; runs:number; wickets:number; legal:boolean; batter:string; bowler:string; extras:number; scoreRuns:number; scoreWickets:number; legalBalls:number; crr:number; commentary?:string; createdAt:string; }
export function oversFromLegalBalls(n:number):string { const safe=Math.max(0,Math.floor(n)); return `${Math.floor(safe/6)}.${safe%6}`; }
export function bucketForRuns(runs:number):PredictionBucket { return runs<=5?'0-5':runs<=10?'6-10':'11+'; }
export function scorePrediction(predicted:PredictionBucket, actual:PredictionBucket):number { if(predicted===actual)return 10; const i=BUCKETS.indexOf(predicted),j=BUCKETS.indexOf(actual); return Math.abs(i-j)===1?3:0; }
export function isGroundedAnswerable(question:string, facts:Record<string,unknown>):boolean { const q=question.toLowerCase(); if(q.includes('top scorer')) return Array.isArray(facts.batters)&&facts.batters.length>0; if(q.includes('total')||q.includes('score')||q.includes('run')) return typeof facts.runs==='number'; if(q.includes('wicket')) return typeof facts.wickets==='number'; return false; }
