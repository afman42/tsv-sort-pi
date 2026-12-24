import f from"fs"
f.readdirSync("/input").map(r=>f.writeFileSync("/output/"+r.slice(0,-2)+"out",(""+f.readFileSync("/input/"+r)).slice(0,-1).split`
`.map(r=>[r.split`	`[1].replace(/\d+/g,r=>r.padStart(99,0)),r+`
`]).sort(([a],[b])=>a<b?-1:a>b).map(r=>r[1]).join``))