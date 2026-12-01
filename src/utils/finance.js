export const money = n => '৳'+Math.round(n).toLocaleString('en-BD');
export function calculate({type='DPS',amount,rate,months,timing='end',method='compound',frequency=12}){
 if([amount,rate,months].some(x=>x===''||x===null||x===undefined||!Number.isFinite(Number(x)))) throw Error('Enter a valid amount, rate and term.');
 const p=Number(amount),r=Number(rate)/100,n=Number(months),m=Number(frequency);
 if(p<1||p>100000000||r<0||r>0.3||!Number.isInteger(n)||n<1||n>360) throw Error('Amount: ৳1–100,000,000; rate: 0–30%; term: 1–360 whole months.');
 let principal,value;if(type==='DPS'){principal=p*n;const i=r/12;value=i===0?principal:p*Math.expm1(n*Math.log1p(i))/i*(timing==='start'?1+i:1);}else if(type==='FDR'){principal=p;if(method==='simple')value=p*(1+r*n/12);else{if(![1,4,12].includes(m))throw Error('Invalid frequency');value=p*Math.pow(1+r/m,m*n/12);}}else throw Error('Unknown calculation type');
 return {principal,value,interest:value-principal};
}
export function goalPlan(goal,amount,months){const a=Number(amount),n=Number(months);if(!Number.isFinite(a)||a<1||a>100000000||!Number.isInteger(n)||n<1||n>360)throw Error('Enter a goal of ৳1–100,000,000 and 1–360 whole months.');return {monthly:Math.ceil(a/n),path:goal==='emergency'?'Savings account':goal==='lump'?'FDR exploration':goal==='invest'?'Investment basics':'DPS exploration'};}
