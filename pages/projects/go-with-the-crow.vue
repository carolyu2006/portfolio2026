<template>
  <OrangoGameStory title="Go With The Crow" subtitle="A two-player chase where one well-timed hit can turn the score around."
    cover="/assets/images/play/orango-crow.webp"
    :details="{ Timeline:'2026', Team:'1 Developer, 2 Game Designers, 2 Marketing Team Members', Role:'Game & Interface Designer', Skills:'Game Design, Controller UI, Unity' }"
    overview="Players steer crows across a picnic blanket to collect oranges and steal them from rivals. Each player uses a phone as a controller and watches the chase on a shared screen. A well-timed punch transfers an orange between players, so chasing the leader can be worth more than picking up the nearest fruit."
    :items="[
      ['Controller Layout', 'Split actions between both thumbs.'],
      ['Steering', 'Placed direction controls on one side.'],
      ['Punching', 'Kept the action button under the opposite thumb.'],
      ['Unity Integration', 'Connected phone inputs to the shared chase.'],
    ]"
    design="The right thumb steers while the left thumb punches. Keeping those actions on opposite sides lets players change direction and attack without looking down for a new button."
    :screens="screens" phone-format="webp"
    :takeaways="takeaways">
    <p class="story">Take the long route to a free orange or cut across the carpet to steal one. After a punch, you have three seconds to move before you can swing again.</p>
    <OrangoRound game="crow" :steps="steps" caption="One orange changes hands. A successful steal takes one from the opponent and adds one to your count." />
    <p class="story">A miss leaves the other crow free to chase you during the cooldown. If both players finish with the same count, the round ends in a draw.</p>
    <figure class="gameplay-video">
      <video controls playsinline preload="metadata" poster="/assets/images/play/orango-crow-gameplay.webp" aria-label="Go With The Crow gameplay recording">
        <source src="/assets/images/play/orango-crow-gameplay.mp4" type="video/mp4">
      </video>
      <figcaption>Players join from their phones, then the chase plays out on the shared screen.</figcaption>
    </figure>
    <template #process>
      <p class="story">I separated the phone controls from the action in Unity. The phone sends a direction or a punch through the server. Unity checks what’s in reach and updates the orange count on the controller.</p>
      <p class="story">For the cover, I staged the chase in Unity using the game’s walk, hit and steal animations. Keeping the orange still gives the viewer a clear destination to follow before the crow turns toward its rival.</p>
    </template>
  </OrangoGameStory>
</template>
<script setup>
const takeaways = [
  [
    "Keep controls under resting thumbs",
    "Putting movement and attack on opposite sides lets players steer and punch while watching the chase."
  ],
  [
    "Show impact on the shared screen",
    "The hit animation makes contact visible to both players, while the phone tracks the orange count."
  ]
]
const steps = [
  ['Race to the fruit','Steer across the carpet. Touching an orange picks it up automatically.'],
  ['Protect the lead','The first crow has one orange. The second closes the gap.'],
  ['Steal on contact','The second crow lands a punch and takes the orange.']
]
const screens = [
  ['go-with-the-crow-join', 'Choose a crow', 'Players pick an accessory on their phone and look for their crow in the lobby.'],
  ['go-with-the-crow-tutorial', 'Learn the controls', 'The laptop introduces the game while the phone shows where to steer and punch.'],
  ['go-with-the-crow-chase', 'Collect oranges', 'The laptop shows the whole chase. The phone keeps each player’s orange count above the controls.'],
  ['go-with-the-crow-finish', 'Game over', 'All four crows line up on the laptop. Each phone shows its player’s crow and a button to return home.']
]
</script>
<style scoped>
.gameplay-video { margin: 24px 0 0; }
.gameplay-video video { display: block; width: 100%; height: auto; border-radius: 12px; background: #f6f3e8; }
</style>
