const fs=require('fs'),vm=require('vm'),assert=require('assert/strict')
const {performance}=require('node:perf_hooks')
let result
let run=new Function('postMessage','var onmessage;'+fs.readFileSync('index.html','utf8').split('id="worker">')[1].split('</script>')[0]+';return onmessage;')(e=>{if(e.error)throw Error(e.error);result=e.result})
let seed=0
const rnd=()=>{seed=Math.imul(seed,1664525)+1013904223|0;return seed/2147483648}
for(const [sec,d,g] of [[.25,120,.5],[2,-12000,-.5],[10,95950,.25],[10,-95950,.75],[60,-127,2]]){
 const n=48000*sec,a=Float32Array.from({length:n},(_,j)=>rnd()*.23*(j<6000?2:1)),b=Float32Array.from(a,(_,j)=>g*(a[j-d]||0))
 const before=performance.now()
 run({data:{A:[a],B:[b],opts:{level:true}}})
 console.log(sec+'s',result.d,result.dbD,Math.round(performance.now()-before)+'ms')
 assert.equal(result.d,d);assert.ok(result.dbD<-140)
}
console.log('All worker tests passed')

