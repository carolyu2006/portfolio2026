<template>
  <OrangoGameStory title="Ortris" subtitle="One shared board, individual scores, and a reason to care about everyone else’s turn."
    cover="/assets/images/projects/orango-games/ortris-cover.webp"
    :details="{ Timeline:'2026', Team:'1 Developer, 2 Game Designers, 2 Marketing Team Members', Role:'Game & Interface Designer', Skills:'Game Design, UI Design, Web Prototyping' }"
    overview="In Ortris, everyone builds the same stack but scores individually. Players take turns placing falling pieces, and the person who completes a row earns all its points. A clever placement can set up an easy score for the next player, while a badly placed piece puts everyone’s round at risk."
    :items="[
      ['Turn Design', 'Defined when control changes hands.'],
      ['Phone Interface', 'Enabled controls only for the active player.'],
      ['Color Coding', 'Assigned each player a distinct piece color.'],
      ['Shared Board', 'Kept past moves visible in the stack.'],
    ]"
    design="The board stays visible on every phone. Only the active player’s buttons light up. Everyone else can watch the stack and plan around the gaps."
    :screens="screens"
    :takeaways="takeaways">
    <p class="story">The game picks randomly among players who have placed the fewest pieces. You have up to 25 seconds to place yours before the turn passes on.</p>
    <OrangoRound game="ortris" :steps="steps" caption="Example turn · The orange player completes a row built by three players and earns all 10 points."/>
    <p class="story">Every cleared row speeds up the fall by 3%, from 0.85 seconds per cell down to 0.35. When time runs out, the player with the most points wins. If the stack hits the ceiling first, everyone loses.</p>
    <template #process>
      <p class="story">I designed the handoff around two questions. Whose turn is it, and who built the stack? The controls answer the first. Each player’s color stays on the board after their piece lands, answering the second.</p>
      <p class="story">The optional display puts the board beside the scores. A player can see a row disappear and follow the points to the person who completed it.</p>
    </template>
  </OrangoGameStory>
</template>
<script setup>
const takeaways = [
  [
    "Give waiting players something to follow",
    "The shared board lets players plan their next move while someone else places a piece."
  ],
  [
    "Make the handoff visible",
    "Showing controls only on the active phone makes it clear whose turn it is."
  ]
]
const steps = [
  ['Find the gap','A square falls toward a two-cell opening in the bottom row.'],
  ['Complete the row','Place the square in the gap. The bottom row is now full.'],
  ['Pass the board','The row clears. The top half of the square stays for the next player.']
]
const screens = [
  ['ortris-active', 'Take a turn', 'Leo moves the blue piece on his phone. The matching blue header above the shared board tells everyone whose turn it is.'],
  ['ortris-handoff', 'Pass the turn', 'Amy takes over. Carol can still see the red piece falling, but the controls on her phone are dimmed.'],
  ['ortris-results', 'See the final stack', 'The stack reaches the top, so nobody wins. Both screens show the final board and each player’s score.']
]
</script>
