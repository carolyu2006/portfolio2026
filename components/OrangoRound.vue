<template>
  <figure class="round">
    <ol>
      <li v-for="([label,detail],i) in steps" :key="label">
        <svg viewBox="0 0 220 122" aria-hidden="true">
          <g v-if="game==='ortris'">
            <rect x="35" y="6" width="150" height="110" rx="7" fill="#242522"/>
            <g v-for="(row,y) in boards[i]" :key="y">
              <rect v-for="(color,x) in row" :key="x" :x="41+x*20" :y="12+y*20" width="18" height="18" rx="3" :fill="colors[color]"/>
            </g>
            <text v-if="i===2" x="110" y="47" fill="#ffad58">+10</text>
          </g>
          <g v-else-if="game==='unripe'">
            <g v-if="i===1">
              <g v-for="(letter,j) in ['A','B','C']" :key="letter" :transform="'translate('+(35+52*j)+' 27) rotate('+((j-1)*9)+' 23 35)'">
                <rect width="46" height="70" rx="3" fill="#fffdf6" stroke="#365b49"/>
                <text x="23" y="33" fill="#365b49">{{ letter }}</text>
                <path d="M9 44H37M9 52H31" stroke="#abaf99" stroke-width="3"/>
                <circle cx="23" cy="4" r="4" fill="#ed731b"/>
              </g>
            </g>
            <g v-else>
              <path d="M23 60H197" stroke="#435649" stroke-width="2"/>
              <circle v-for="n in 7" :key="n" :cx="23+(n-1)*29" cy="60" r="4" fill="#435649"/>
              <circle :cx="i?168:81" cy="60" r="10" fill="#f98118" stroke="white" stroke-width="2"/>
              <text :x="i?168:81" y="38" fill="#26382e">{{ i?'+2':'−1' }}</text>
              <g fill="#435649" class="ticks"><text x="23" y="89">−3</text><text x="110" y="89">0</text><text x="197" y="89">+3</text></g>
            </g>
          </g>
          <g v-else>
            <path d="M18 91H202" stroke="#bdc4ab" stroke-width="2"/>
            <g v-for="j in 2" :key="j" :transform="'translate('+((j===1?[46,65,86]:[174,163,139])[i])+' 65) scale('+(j===1?1:-1)+' 1)'">
              <path d="M-7 11V25M7 11V25" stroke="#21211f" stroke-width="5"/>
              <rect x="-20" y="-22" width="40" height="42" rx="15" fill="#242522"/>
              <rect x="-14" y="-28" width="27" height="10" rx="3" :fill="j===1?'#427251':'#637bb2'"/>
              <circle cx="12" cy="-6" r="5" fill="white"/><circle cx="14" cy="-6" r="2"/>
              <path d="M18 -2L29 2L18 6Z" fill="#ff881d"/>
            </g>
            <g :transform="'translate('+[108,65,139][i]+' '+(i?15:76)+')'">
              <rect x="-10" y="-8" width="20" height="17" rx="4" fill="#ff881d"/>
              <path d="M0 -8Q-2 -16 -10 -14Q-8 -7 0 -8" fill="#426b47"/>
            </g>
            <path v-if="i===2" d="M110 37L114 49L123 36M105 43L100 35" fill="none" stroke="#ed731b" stroke-width="3"/>
          </g>
        </svg>
        <strong>{{ label }}</strong>
        <span>{{ detail }}</span>
      </li>
    </ol>
    <figcaption>{{ caption }}</figcaption>
  </figure>
</template>

<script setup>
defineProps({ game:String, steps:Array, caption:String })
const colors = ['#383936','#568467','#f78222','#7189ce']
const boards = [
  ['0002200','0002200','0000000','1100000','1130033'],
  ['0000000','0000000','0000000','1102200','1132233'],
  ['0000000','0000000','0000000','0000000','1102200']
]
</script>

<style scoped>
.round { margin:26px 0; }
.round ol { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:32px; padding:0; list-style:none; margin:0; }
.round ol li { position:relative; display:grid; align-content:start; gap:7px; margin:0; }
.round li+li::before { content:'→'; position:absolute; left:-26px; top:0; height:auto; aspect-ratio:1.8; width:calc(100% + 20px); display:flex; align-items:center; font-size:20px; pointer-events:none; }
.round svg { display:block; width:100%; background:#f6f3e8; border-radius:10px; margin-bottom:8px; }
.round text { text-anchor:middle; font:700 18px var(--font-mono,monospace); }
.round .ticks text { font-size:13px; }
.round strong { font:600 20px/1.2 var(--font-display); }
.round span { font-size:16px; line-height:1.5; }
@media(max-width:680px){
.round ol { grid-template-columns:1fr; gap:30px; }
.round ol li { grid-template-columns:36% 1fr; column-gap:14px; }
.round svg { grid-row:1/3; align-self:center; margin:0; }
.round li+li::before { content:'↓'; width:auto; top:-27px; left:16%; }
.round strong { font-size:18px; }
.round span { font-size:14px; }
}
</style>
