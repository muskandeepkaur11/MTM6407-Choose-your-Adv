// Simple Choose Your Own Adventure app
// Story data is embedded below in 'STORY' constant.
// Each page has: id, title, text (HTML allowed), choices: [{ text, target }]
(() => {
  const STORY = {
    start: "intro",
    pages: {
      "intro": {
        "title": "A Strange Letter",
        "text": "<p>You find a sealed letter on your doorstep one rainy evening — no return address, only your name. The letter trembles slightly as if something moved inside. You break the seal.</p><p>Inside is a short note: <em>"If you seek the truth, follow what glows at midnight."</em></p>",
        "choices": [
          { "text": "Go outside and look for the glow.", "target": "outside" },
          { "text": "Open the attic door — maybe something inside moved.", "target": "attic" },
          { "text": "Ignore the letter and make a cup of tea.", "target": "tea" }
        ]
      },
      "outside": {
        "title": "The Garden at Midnight",
        "text": "<p>The rain has stopped. Dew sparkles on the lawn. At the far end of the garden, an eerie blue light dances near the old oak tree.</p>",
        "choices": [
          { "text": "Approach the blue light.", "target": "light" },
          { "text": "Call out to see if anyone is there.", "target": "call" },
          { "text": "Quietly go back inside — it's probably nothing.", "target": "back_inside" }
        ]
      },
      "attic": {
        "title": "Attic Shadows",
        "text": "<p>The attic is dim. Dust motes swirl. In the corner you find an old trunk with a faint glow underneath its lid.</p>",
        "choices": [
          { "text": "Open the trunk carefully.", "target": "trunk_open" },
          { "text": "Leave the attic and check the living room.", "target": "living_room" },
          { "text": "Close the attic and go back to bed.", "target": "bed" }
        ]
      },
      "tea": {
        "title": "Comfort in a Cup",
        "text": "<p>You make tea and sit by the window, watching the rain. For a while, the world feels ordinary and safe. But the note's words linger.</p>",
        "choices": [
          { "text": "Change your mind and go outside after all.", "target": "outside" },
          { "text": "Toss the letter in the bin and sleep.", "target": "sleep" }
        ]
      },
      "light": {
        "title": "The Lantern",
        "text": "<p>As you approach, the light resolves into a small lantern hovering a few inches above the ground. Its flame is blue and warm like a heartbeat.</p>",
        "choices": [
          { "text": "Pick up the lantern.", "target": "pick_lantern" },
          { "text": "Follow where the lantern flickers toward the hedge.", "target": "hedge" }
        ]
      },
      "call": {
        "title": "An Echo",
        "text": "<p>You call out. Your voice sounds lost. In response, the blue light pauses, then floats higher, as if inviting you to follow.</p>",
        "choices": [
          { "text": "Follow the floating light.", "target": "light" },
          { "text": "Shout again and demand answers.", "target": "shout" }
        ]
      },
      "back_inside": {
        "title": "Safety",
        "text": "<p>You return inside and lock the door. The house feels quieter, but you're left wondering what you missed.</p>",
        "choices": [
          { "text": "Try to sleep.", "target": "sleep" },
          { "text": "Stand guard by the window.", "target": "guard" }
        ]
      },
      "trunk_open": {
        "title": "Old Letters",
        "text": "<p>The trunk contains yellowed letters bound by a ribbon. At the bottom is a small brass key with a blue stone set in it — it glows faintly.</p>",
        "choices": [
          { "text": "Take the key.", "target": "take_key" },
          { "text": "Leave everything as it is.", "target": "leave_trunk" }
        ]
      },
      "living_room": {
        "title": "Faint Footsteps",
        "text": "<p>In the living room, the fire has gone low. There's a damp footprint on the rug that wasn't there before.</p>",
        "choices": [
          { "text": "Follow the footprints to the back door.", "target": "back_door" },
          { "text": "Call the police.", "target": "police" }
        ]
      },
      "bed": {
        "title": "Sleepless Night",
        "text": "<p>You try to sleep, but keep waking at the sound of distant music. In the morning, you find a small envelope under your pillow.</p>",
        "choices": [
          { "text": "Open the envelope.", "target": "envelope" },
          { "text": "Ignore it and go to work.", "target": "work" }
        ]
      },
      "sleep": {
        "title": "Quiet Ending",
        "text": "<p>You sleep and the world keeps its secrets. Nothing remarkable happens — or maybe you simply stopped looking.</p>",
        "choices": [
          { "text": "Restart the story.", "target": "intro" }
        ]
      },
      "pick_lantern": {
        "title": "Light of Memory",
        "text": "<p>The lantern warms your palm. Visions flicker — a child's laughter, a key hidden, an old garden gate. The lantern whispers: <em>'Find what's locked.'</em></p>",
        "choices": [
          { "text": "Look for a lock that fits the key.", "target": "gate" },
          { "text": "Blow out the lantern and put it down.", "target": "drop_lantern" }
        ]
      },
      "hedge": {
        "title": "A Hidden Gate",
        "text": "<p>The light leads you to a portion of the hedge that parts like a curtain. Behind it, a small iron gate stands closed, a lock with no key.</p>",
        "choices": [
          { "text": "Try to open the lock.", "target": "try_lock" },
          { "text": "Go back and search the house for a key.", "target": "attic" }
        ]
      },
      "shout": {
        "title": "Shout Into the Night",
        "text": "<p>Your shout startles a fox. The blue light darts away and vanishes. For now, the trail is gone.</p>",
        "choices": [
          { "text": "Search the garden anyway.", "target": "outside" },
          { "text": "Call it a night.", "target": "sleep" }
        ]
      },
      "take_key": {
        "title": "Key in Hand",
        "text": "<p>You take the key. It fits snugly in your palm and hums. Perhaps it belongs to the gate in the garden.</p>",
        "choices": [
          { "text": "Go to the garden gate.", "target": "hedge" },
          { "text": "Keep searching the house.", "target": "living_room" }
        ]
      },
      "leave_trunk": {
        "title": "Left Alone",
        "text": "<p>You leave the trunk. Sometimes things prefer to stay hidden.</p>",
        "choices": [
          { "text": "Head downstairs.", "target": "living_room" },
          { "text": "Close the attic and sleep.", "target": "bed" }
        ]
      },
      "back_door": {
        "title": "Footprints Lead Out",
        "text": "<p>The footprints lead through the back door into the dew. They stop at the garden, where the blue light used to be.</p>",
        "choices": [
          { "text": "Follow the faint path in the grass.", "target": "light" },
          { "text": "Call for backup (police).", "target": "police" }
        ]
      },
      "police": {
        "title": "Authorities",
        "text": "<p>Police arrive, make a cursory check, and leave. Officially, there is no cause for alarm, but curiosity remains.</p>",
        "choices": [
          { "text": "Do your own investigation.", "target": "attic" },
          { "text": "Let it go.", "target": "sleep" }
        ]
      },
      "envelope": {
        "title": "A Small Map",
        "text": "<p>The envelope contains a map with an X marked at an old well on nearby moorland and the words: <em>'Bring the lantern.'</em></p>",
        "choices": [
          { "text": "Plan a trip to the moor at dawn.", "target": "moor" },
          { "text": "Keep the map and do nothing.", "target": "sleep" }
        ]
      },
      "work": {
        "title": "Routine",
        "text": "<p>You go to work and the mystery fades like steam. Sometimes choices are forever postponed.</p>",
        "choices": [
          { "text": "Restart and choose differently.", "target": "intro" }
        ]
      },
      "gate": {
        "title": "Unlocking",
        "text": "<p>The key turns in a rusty lock. The gate creaks open. Beyond it is a path lit by soft blue lanterns leading to an empty courtyard—and in the center, a statue with a missing stone.</p>",
        "choices": [
          { "text": "Examine the statue.", "target": "statue" },
          { "text": "Return home with the lantern.", "target": "back_inside" }
        ]
      },
      "drop_lantern": {
        "title": "Embers",
        "text": "<p>The lantern dims and collapses into a small, harmless stone. The glow is gone and so is the trail.</p>",
        "choices": [
          { "text": "Pocket the stone and rest.", "target": "sleep" },
          { "text": "Smash the stone out of fear.", "target": "smash" }
        ]
      },
      "try_lock": {
        "title": "Locked",
        "text": "<p>The lock won't budge without a key.</p>",
        "choices": [
          { "text": "Search the house for a key.", "target": "attic" },
          { "text": "Force the lock.", "target": "force" }
        ]
      },
      "moor": {
        "title": "Moor at Dawn",
        "text": "<p>On the moor the air is thin. The well is empty but at its edge you find a ring of small lanterns and a shallow cavity with a perfect stone socket.</p>",
        "choices": [
          { "text": "Place the lantern (if you have one) into the socket.", "target": "place_lantern" },
          { "text": "Take a stone and go home.", "target": "home_with_stone" }
        ]
      },
      "statue": {
        "title": "The Missing Stone",
        "text": "<p>The statue's empty socket seems to fit the blue stone from your lantern exactly. When you place it, the statue's eyes light and a gentle voice thanks you.</p>",
        "choices": [
          { "text": "Accept the blessing and be granted a wish.", "target": "wish" },
          { "text": "Decline and return quietly.", "target": "back_inside" }
        ]
      },
      "place_lantern": {
        "title": "Reveal",
        "text": "<p>The lantern activates the moor's old mechanism. A hidden chest opens revealing a journal that explains the lantern protects the village from nightmares.</p>",
        "choices": [
          { "text": "Take the journal and protect the lantern's secret.", "target": "guardian" },
          { "text": "Leave everything as it is and walk away.", "target": "sleep" }
        ]
      },
      "home_with_stone": {
        "title": "Curiosity Keeps",
        "text": "<p>You bring the stone home. That night, it pulses faintly on your shelf — your life is quietly different now.</p>",
        "choices": [
          { "text": "Live with the secret.", "target": "sleep" },
          { "text": "Return the stone to the well.", "target": "moor" }
        ]
      },
      "force": {
        "title": "Broken",
        "text": "<p>You force the lock and break something important inside: a mechanism, perhaps. The light falters and the lantern's glow grows distant.</p>",
        "choices": [
          { "text": "Mend what you can.", "target": "attic" },
          { "text": "Leave and hide what you broke.", "target": "sleep" }
        ]
      },
      "smash": {
        "title": "Shards",
        "text": "<p>Shards scatter. Something inside the fragments hums faintly, and later you dream of lanterns going out across the world.</p>",
        "choices": [
          { "text": "Try to gather the fragments.", "target": "attic" },
          { "text": "Accept that you cannot fix it.", "target": "sleep" }
        ]
      },
      "guardian": {
        "title": "Guardian of the Light",
        "text": "<p>You become the guardian. Nights are safer now, but you also carry the weight of keeping the lantern hidden.</p>",
        "choices": [
          { "text": "Embrace the duty (ending).", "target": "ending_guardian" },
          { "text": "Pass the lantern to someone else.", "target": "ending_pass" }
        ]
      },
      "wish": {
        "title": "A Wish Granted",
        "text": "<p>Your wish is simple: safety for your family. The statue nods; the courtyard warms; you return home knowing they are protected.</p>",
        "choices": [
          { "text": "Live happily (ending).", "target": "ending_happy" }
        ]
      },
      "ending_guardian": {
        "title": "Ending: Guardian",
        "text": "<p>You live on as a quiet protector — a small life with a significant secret. The village sleeps easy.</p>",
        "choices": [
          { "text": "Restart", "target": "intro" }
        ]
      },
      "ending_pass": {
        "title": "Ending: Passing On",
        "text": "<p>You find another soul worthy. The lantern's secret continues, and you move on with a burden lifted.</p>",
        "choices": [
          { "text": "Restart", "target": "intro" }
        ]
      },
      "ending_happy": {
        "title": "Ending: Safe Home",
        "text": "<p>Your family is safe. The rest remains a gentle mystery.</p>",
        "choices": [
          { "text": "Restart", "target": "intro" }
        ]
      }
    }
  };

  // App state
  let current = STORY.start;
  const history = [];

  // Elements
  const pageEl = document.getElementById('page');
  const choicesEl = document.getElementById('choices');
  const titleEl = document.getElementById('title');
  const backBtn = document.getElementById('backBtn');
  const restartBtn = document.getElementById('restartBtn');

  function render(id) {
    const page = STORY.pages[id];
    if (!page) {
      pageEl.innerHTML = '<p>Page not found.</p>';
      choicesEl.innerHTML = '';
      return;
    }
    titleEl.textContent = page.title || 'Adventure';
    pageEl.innerHTML = page.text || '';
    choicesEl.innerHTML = '';
    if (Array.isArray(page.choices)) {
      page.choices.forEach((choice, i) => {
        const btn = document.createElement('button');
        btn.className = 'choice-btn';
        btn.setAttribute('role','listitem');
        btn.innerHTML = choice.text;
        btn.addEventListener('click', () => {
          history.push(id);
          current = choice.target;
          render(current);
        });
        choicesEl.appendChild(btn);
      });
    }
    // update back button enabled state
    backBtn.disabled = history.length === 0;
  }

  backBtn.addEventListener('click', () => {
    if (history.length === 0) return;
    current = history.pop();
    render(current);
  });

  restartBtn.addEventListener('click', () => {
    history.length = 0;
    current = STORY.start;
    render(current);
  });

  // initial render
  render(current);

  // Expose for debugging
  window.__CYOA__ = { STORY, render, history };
})();
