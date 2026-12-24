import f from"fs"
let[i]=f.readdirSync("/input")
f.writeFileSync("/output/"+i.slice(0,-2)+"out",(""+f.readFileSync("/input/"+i)).slice(0,-1).split`
`.map(r=>[r.split`	`[1].replace(/\d+/g,r=>r.padStart(99,0)),r]).sort(([a],[b])=>a<b?-1:a>b).map(r=>r[1]).join`
`+`
`)