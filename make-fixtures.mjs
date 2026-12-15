import {writeFileSync,mkdirSync} from "node:fs";
mkdirSync("fixtures",{recursive:true});
for(const [name,target] of [["normal","123456"],["contrast","654321"],["third","456123"]]) {
 const cmap=`/CIDInit /ProcSet findresource begin
12 dict begin
begincmap
/CIDSystemInfo << /Registry (Adobe) /Ordering (UCS) /Supplement 0 >> def
/CMapName /Fixture def
/CMapType 2 def
1 begincodespacerange
<00> <FF>
endcodespacerange
1 beginbfrange
<20> <7E> <0020>
endbfrange
6 beginbfchar
${[...target].map((c,i)=>`<3${i+1}> <003${c}>`).join("\n")}
endbfchar
endcmap
CMapName currentdict /CMap defineresource pop
end
end`;
 const stream=s=>`<< /Length ${s.length} >>\nstream\n${s}\nendstream`;
 const segments=[[0,17,9,2],[8,9,2,9],[8,0,2,9],[0,0,9,2],[-1,0,2,9],[-1,9,2,9],[0,8,9,2]];
 const patterns=['bc','abdeg','abcdg','bcfg','acdfg','acdefg'];
 const outlines=patterns.map((pattern,i)=>[...pattern].map(seg=>{const [x,y,w,h]=segments[seg.charCodeAt(0)-97];return `${165+i*14+x} ${155+y} ${w} ${h} re f`;}).join(' ')).join(' ');
 const visible=`BT /F1 24 Tf 38 155 Td (Tracking ID:) Tj ET ${outlines} BT /F1 24 Tf 165 155 Td 3 Tr (123456) Tj ET BT /F1 13 Tf 38 112 Td 0 Tr (Synthetic PDF fixture) Tj ET`;
 const o=["<< /Type /Catalog /Pages 2 0 R >>","<< /Type /Pages /Kids [3 0 R] /Count 1 >>","<< /Type /Page /Parent 2 0 R /MediaBox [0 0 480 240] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>","<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding /ToUnicode 6 0 R >>",stream(visible),stream(cmap)];
 let s="%PDF-1.5\n";const offsets=o.map((x,i)=>{const a=s.length;s+=`${i+1} 0 obj\n${x}\nendobj\n`;return a;});const xref=s.length;s+=`xref\n0 7\n0000000000 65535 f \n${offsets.map(a=>String(a).padStart(10,'0')+" 00000 n \n").join("")}trailer\n<< /Size 7 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
 writeFileSync(`fixtures/${name}.pdf`,s);
}
