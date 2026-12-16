<template>
  <OrangoGameStory title="Unripe" subtitle="A mock trial where the room can see who changed their mind."
    cover="/assets/images/projects/orango-games/unripe-cover.webp"
    :details="{ Timeline:'2026', Team:'1 Developer, 2 Game Designers, 2 Marketing Team Members', Role:'Game & Interface Designer', Skills:'Game Design, UI Design, Unity Prototyping' }"
    overview="In Unripe, judges vote before and after a mock trial to see how the arguments changed their minds. A four-panel comic introduces the case. Both sides present evidence on a shared board while judges weigh the arguments. Comparing the two votes reveals shifts in confidence even when the verdict stays the same."
    :items="[
      ['Judge Interface', 'Designed the judges’ phone view.'],
      ['Team Interfaces', 'Created screens for both legal teams.'],
      ['Debate Timing', 'Combined timed exchanges into five minutes.'],
      ['Evidence Board', 'Brought both sides’ evidence onto one screen.'],
    ]"
    design="Lawyers need private access to their evidence. Judges need a way to weigh both arguments. The phone changes with each role, while the shared board keeps the room focused on the same exhibits."
    :screens="screens"
    :takeaways="takeaways">
    <p class="story">Each judge starts on a seven-point scale from −3, strongly not guilty, to +3, strongly guilty. One randomly selected player chooses a side for their team. The shared screen then reveals the opening vote.</p>
    <OrangoRound game="unripe" :steps="steps" caption="Example ballot · One judge moves three points toward guilty after hearing the evidence."/>
    <p class="story">The final votes are added together. A positive total favors the prosecution and a negative total favors the defense. In a rematch, the teams stay together and the previous losing team chooses its side first.</p>
    <figure class="gameplay-video">
      <video controls playsinline preload="metadata" poster="/assets/images/play/orango-unripe.webp" aria-label="Unripe gameplay recording">
        <source src="/assets/images/play/orango-unripe.mp4" type="video/mp4">
      </video>
      <figcaption>One trial from start to finish: joining, the opening vote, the case, the debate and the final result.</figcaption>
    </figure>
      <details>
          <summary>Role assignments by group size</summary>
          <table class="orango-roles">
              <thead><tr><th scope="col">Players</th><th scope="col">Prosecution</th><th scope="col">Defense</th><th scope="col">Judges</th></tr></thead>
              <tbody>
                  <tr v-for="([players, eachSide, judges]) in roles" :key="players">
                      <th scope="row">{{ players }}</th><td>{{ eachSide }}</td><td>{{ eachSide }}</td><td>{{ judges }}</td>
                  </tr>
              </tbody>
          </table>
      </details>
    <template #unripe-court>
      <div class="court-desks">
        <figure v-for="([role, label, format], index) in desks" :class="{ active: index === currentDesk }" :aria-hidden="index !== currentDesk" :key="role">
          <img :src="`/assets/images/projects/orango-games/unripe-desk-${role}.${format}`"
            :alt="`${label} controls during the debate`" loading="lazy">
          <figcaption>{{ label }}</figcaption>
        </figure>
        <button type="button" :aria-label="paused ? 'Resume phone rotation' : 'Pause phone rotation'"
          @click="paused = !paused">{{ paused ? '▶' : 'Ⅱ' }}</button>
      </div>
    </template>
    <template #process>
      <p class="story">The Unity prototype asked players to tap rapidly to claim a side or take the mic. Timed turns, jury questions and closing arguments broke the debate into short exchanges.</p>
      <p class="story">For the web version, I combined those exchanges into one five-minute debate. Judges can pin three exhibits for the room. Pinning a fourth replaces the oldest, so the board follows the argument as it changes.</p>
    </template>
  </OrangoGameStory>
</template>
<script setup>
const takeaways = [
  [
    "Make changes of mind visible",
    "An opening vote shows how far opinions move after the debate, even when the verdict stays the same."
  ],
  [
    "Let judges curate the evidence",
    "A three-exhibit limit keeps the shared board focused on the argument the room is hearing."
  ]
]
const roles = [[3, 1, 1], [4, 1, 2], [5, 2, 1], [6, 2, 2], [7, 3, 1], [8, 3, 2], [9, 3, 3]]
const steps = [
  ['First impression','A judge starts at −1, leaning slightly toward the defense.'],
  ['Make the case','Teams get one minute to review evidence and five minutes to debate. Judges pin key exhibits.'],
  ['Vote again','The judge now votes +2. The final tally combines all judges’ votes.']
]
const desks = [['plaintiff', 'Prosecution', 'jpg'], ['judge', 'Judge', 'jpg'], ['defendant', 'Defense', 'webp']]
const currentDesk = ref(0)
const paused = ref(false)
let deskTimer
onMounted(() => {
  deskTimer = window.setInterval(() => {
    if (!paused.value) currentDesk.value = (currentDesk.value + 1) % desks.length
  }, 2000)
})
onUnmounted(() => clearInterval(deskTimer))

const screens = [
  ['unripe-lobby', 'Join the courtroom', 'Players use the room code shown on the laptop to join. Their phones show where they sit in the courtroom.'],
  ['unripe-rules', 'Learn the roles', 'The laptop introduces the case files while the rules stay on each phone.'],
  ['unripe-scale', 'Understand the ballot', 'The shared screen demonstrates the seven-point scale before anyone casts a vote.'],
  ['unripe-case', 'Read the case', 'The laptop introduces the case panel by panel. Players can review all four panels on their phones.'],
  ['unripe-vote', 'Cast a private vote', 'The room sees the question while each judge records a first impression on the slider.'],
  ['unripe-roles', 'Choose a side', 'One player chooses which side to argue on their phone. The laptop shows both sides to the room.'],
  ['unripe-opening', 'Reveal the first vote', 'The scales tip toward the defense as the opening votes appear.'],
  ['unripe-prep', 'Prepare for court', 'A shared countdown gives both sides a minute to review their files and plan an argument.'],
  ['unripe-court', 'Present the evidence', 'Both sides can respond from their phones. The judge can pin up to three exhibits on the shared board.', '/assets/images/projects/orango-games/unripe-court-laptop.mp4'],
  ['unripe-revote', 'Vote again', 'Judges return to the same question and slider after hearing both arguments. The two sides wait for the verdict.'],
  ['unripe-verdict', 'See the verdict', 'The laptop compares the opening and final votes. The defense wins this round. Players can start another case or return home.']
]
</script>
<style scoped>
.court-desks { position:relative; display:grid; min-width:0; }
.court-desks figure { grid-area:1/1; margin:0; opacity:0; pointer-events:none; transition:opacity .2s; }
.court-desks figure.active { opacity:1; pointer-events:auto; }
.court-desks img { display:block; width:100%; height:auto; max-height:440px; object-fit:contain; margin:0; border-radius:6px; }
.court-desks figure figcaption { text-align:center; font-size:clamp(10px,1.2vw,15px); margin:6px 0 0; }
.court-desks button { position:absolute; top:4px; right:4px; border:0; border-radius:50%; width:24px; height:24px; padding:0; background:#0009; color:white; cursor:pointer; }
.gameplay-video { margin: 24px 0 0; }
.gameplay-video video { display: block; width: 100%; height: auto; border-radius: 12px; background: #f6f3e8; }
</style>
