# The Long Way Down: a 70 km freefall chase

An Opus 5.6 video by [@Aiinplan](https://x.com/Aiinplan) · [Original post with the video](https://x.com/Aiinplan/status/2135442755786514513)

- **Category:** Games & interactive
- **Author:** [@Aiinplan](https://x.com/Aiinplan) (Aiinplan)
- **Posted:** 2026-12-23 (JST)
- **Tech (from the post):** Three.js · WebGL · Shader · Physics · Audio · Playable
- **Video length:** 32s

70 公里高空无伞坠落追逐：浏览器游戏：70 公里高空、一名无降落伞的女子在前方；Opus 5.6 制作，单文件 257 KB，无引擎无库

> Note: Posted by @Aiinplan; the post credits the game to Ryan Sael (@RyanSael). Post says the game uses no engines.

## Prompt

No prompt text was captured from the post. See the [original post](https://x.com/Aiinplan/status/2135442755786514513).

## Original post

> 70 km above the ocean. 28,042 km/h. 26 times the speed of sound. And a woman with no parachute, 1,390 meters ahead of you.
>
> This is a browser game. Claude Opus 5.6 built it.
>
> → 1 file
> → 257 KB of code (106 KB over the wire)
> → 0 engines
> → 0 libraries
> → 0 separate model, texture or sound files
> → 0 installs, 0 sign-ups
>
> One photo on your phone is about 10 times bigger than this entire game.
>
> It's called The Long Way Down. Made by Ryan Sael (@RyanSael).
>
> The link to play is in the first comment.
>
> Now the long version. The story, every stage of the fall, how scoring works, tips for your first run, the real physics, and why this game is worth talking about right now.
>
> 1. THE SETUP TAKES TWO SENTENCES
>
> A space station is burning and breaking apart above your head. Mira, your crewmate, is already falling. She has no parachute.
>
> You do. You also have a heat shield, glowing orange around the rim, and you are standing on it like a surfboard.
>
> That's it. No five-minute opening cutscene. No "press X to open your journal". The title screen has two lines of story: she is falling without a parachute, catch her before the sea does.
>
> You understand the goal in three seconds. You understand the stakes in three seconds. You understand the controls in three seconds.
>
> Plenty of huge games can't say that after an hour of tutorials.
>
> 2. THE CONTROLS: ONE BUTTON AND A MOUSE
>
> → Mouse or arrow keys: steer
> → Hold Space: dive
> → Let go of Space: brake
> → Stay in her smoke: close the gap three times faster
>
> That's the full list.
>
> The last line is the interesting one.
>
> Mira leaves a long trail of orange smoke behind her. It winds over the clouds like a road somebody painted in the air. While you're inside it, it pulls you forward. Drift out and the game tells you right away to get back in.
>
> So the smoke does three jobs at once:
>
> • it shows you where to fly
> • it makes you faster
> • it reminds you there's a person up ahead, not a waypoint
>
> One detail replaces the navigation arrow, the speed boost and the story reminder. That's good game design, no matter who or what made it.
>
> 3. STAGE ONE: SURFING THE SHIELD (70 KM TO ABOUT 40 KM)
>
> You start at 70.0 km, moving at 28,042 km/h, with Mira 1,390 m ahead.
>
> Below you is an unbroken sea of cloud with a spiral in the middle. That's a hurricane. Its eye is where you're going, because that's where Mira is falling.
>
> Above you is the giant ring of the station. It's burning in several places, trailing fire, and it isn't just scenery. The ring snaps into pieces, and those pieces cross your path.
>
> The rule is simple. A circle on screen shows where the next piece will pass. Don't be inside it.
>
> But there's a temptation.
>
> → Every hit costs you 50 meters
> → Three hits tear your suit open and end the run
> → A near miss earns 150 to 500 points and pushes you forward
>
> One example from an autopilot run: a solar panel the size of a house goes by 3.4 meters away. NEAR MISS. Plus 320 points and a shove in the back.
>
> So the whole time, the game is whispering: what if you went a little closer?
>
> You can fly safe and arrive late. You can take risks and arrive early. Or you can take one risk too many.
>
> While you decide, the air gets thicker and your speed melts away:
>
> → 70.0 km: 28,042 km/h
> → 63.0 km: 26,875 km/h
> → 57.1 km: 23,999 km/h
> → 35.0 km: 4,910 km/h
>
> You watch that counter and you can feel the atmosphere grabbing you by the shoulders.
>
> 4. STAGE TWO: THE JUMP (AROUND 40 KM)
>
> The shield has done its job. At about 41 km the game gives you a prompt: Space, jump.
>
> Hit it in time and you get CLEAN JUMP: 200 points, and 30 meters off the gap to Mira. Miss it and you get thrown off anyway, just without the bonus.
>
> Now there's no board under you. Just a suit, a backpack with glowing lights, and a sky that's still nearly black.
>
> The camera drops in behind you. The horizon is still curved. The eye of the hurricane keeps growing.
>
> 5. STAGE THREE: THE DIVE (39 KM TO 15 KM)
>
> You're falling headfirst now, and smaller debris is raining down around you, every piece with its own tail of fire.
>
> Mira's smoke matters even more here. Inside it you gain up to 25 extra meters every second. Outside it, that bonus drains away.
>
> On the left side of the screen there's a vertical altitude scale. It has four marks, and they tell the whole drama without a word of dialogue:
>
> → JUMP: where you leave the shield
> → CLOUD TOPS: where the storm begins
> → CATCH: where you'll reach her if you keep flying like this
> → TOO LATE: where it's over
>
> The CATCH mark moves in real time. Fly well and it climbs. Make a mistake and it slides toward the red line. If things are really bad, the game tells you how many meters short you'll be.
>
> Early in the autopilot run it said 744 meters short. Later, 454. Then 259. By 35 km it had flipped: you'll catch her at 3.3 km.
>
> This is more stressful than any countdown. A timer tells you how long you have left. This scale tells you how it ends.
>
> 6. STAGE FOUR: INSIDE THE EYE (15 KM AND BELOW)
>
> At about 15 km you drop into the eye.
>
> The sky closes up and a wall of cloud rises on every side. You're falling down a well roughly one and a half Everests deep.
>
> The game does two lovely things here.
>
> First, if your suit is damaged, one tear closes by itself. SUIT SEALED. A small gift right before the hardest part.
>
> Second, somewhere in here you drop below Mach 1, and your own shock wave catches up with you. SOUND BARRIER.
>
> Most games show you the sound barrier when you speed up. Here you cross it in the other direction, because you've been slowing down the entire time. Which makes sense. You hit the atmosphere at Mach 26.
>
> 7. STAGE FIVE: THE CATCH
>
> This is where the game turns everything it taught you upside down.
>
> You've been holding Space for 60 kilometers. Faster, faster, faster.
>
> Now you have to let go.
>
> → Under 150 m: get ready to brake
> → Under 30 m: the catch begins
> → Arrive at full speed: TOO FAST, and you shoot right past her
>
> To save her, you have to stop chasing her. Spread out, slow down, and let her drift to you.
>
> Missed? The game tells you to spread out and let her come back up to you. There's still a chance, but you're running out of sky.
>
> This idea is worth the whole game. It's one button, and the meaning of letting go changes. At the start it's a mistake. At the end it's the rescue.
>
> When it works, the screen says GOT HER, along with the altitude where you did it.
>
> The higher the catch, the bigger the reward: 1,500 points, plus about 700 for every kilometer you had to spare.
>
> 8. STAGE SIX: ONE PARACHUTE, TWO PEOPLE, ONE SHIP
>
> You thought that was the ending? You're both still falling into the ocean.
>
> → Open the chute above roughly 700 m: GOOD OPENING, +500
> → Forget to pull: the backup chute fires, no bonus
>
> Then comes the landing. Below you there's a storm. In the storm there's a ship. On the ship there's a pad with a letter H. You steer the canopy and put the circle on the H.
>
> → Land on the deck: 2,000 to 3,000 points
> → Within 3.5 meters of the center: BULLSEYE
> → Miss the ship: SPLASHDOWN. Fewer points, but you're both alive
>
> You fall 70 kilometers, and the final result is measured in meters from a painted letter.
>
> Then comes the last shot: two people in spacesuits hugging on a deck in the middle of a storm. Not a single line of dialogue.
>
> 9. ONE FULL RUN, KILOMETER BY KILOMETER
>
> Instead of more general description, here's one complete autopilot run. Every number comes from the screen.
>
> 70.0 km
> 28,042 km/h. Mira at 1,390 m. Score: 1.
> The station is still in one piece, but it's already on fire.
>
> 63.0 km
> 26,875 km/h. Mira at 1,376 m.
> We're in the smoke. The forecast is bad: 762 meters short.
>
> 60.0 km
> 25,428 km/h. Mira at 1,357 m.
> The station's ring has snapped. The first red circle appears. Something is about to come through it.
>
> 58.6 km
> 24,713 km/h. Mira at 1,340 m.
> First near miss: 3.4 meters, +320.
>
> 35.0 km
> 4,910 km/h. Mira at 922 m. Score: 2,546.
> The shield is gone, we're falling on our own. New forecast: a catch at 3.3 km.
>
> 15.1 km
> 1,303 km/h. Mira at 468 m. Score: 5,352.
> Entering the eye. The forecast is even better: 7.9 km.
>
> 13.5 km
> 1,005 km/h, Mach 0.95. Mira at 389 m.
> The sound barrier is behind us.
>
> 11.6 km
> 779 km/h. Mira at 265 m. Score: 7,119.
> Debris passes 2.0 meters away. The game has stopped saying NEAR MISS. Now it says TOO CLOSE. +410.
>
> 10.7 km
> 707 km/h. Mira at 196 m. Score: 7,592.
> Another one, 2.3 meters. +390.
>
> 7.2 km
> Got her.
>
> 6.3 km
> 325 km/h. Score: 15,882. Two people falling together.
>
> Under the clouds
> Chute opened on time, +500. Dark ocean below, and a ship riding the waves.
>
> The deck
> 0.8 meters from the center of the H.
>
> Final result: 19,282 points, 81% of the chase spent in her smoke, 18 near misses, suit in one piece at the finish. Grade: S.
>
> That's your bar. The autopilot doesn't panic and its palms don't sweat, and it still spent almost a fifth of the chase outside the smoke.
>
> Which means 19,282 can be beaten.
>
> 10. WHAT HAPPENS WHEN YOU FAIL
>
> This is the part that shows the game's character best.
>
> Mira doesn't die. Ever.
>
> Too late, suit torn open, flew straight past her: every single time, her backup chute saves her. The game is honest that you didn't make it, but it doesn't punish you with somebody's death.
>
> Then it tells you what went wrong:
>
> • spent less than 60% of the chase in the smoke? It reminds you it's three times faster in there
> • took three hits? It reminds you about the circles
> • shot past her? It reminds you to let go of Space
>
> And one more thing. After every failure, Mira starts 75 meters closer. It stacks up to five times, so you can get a head start of as much as 375 meters.
>
> The game never asks, in that slightly insulting way, whether you'd like to switch to easy mode. It quietly moves her closer and mentions it in one line.
>
> There's also the C key: autopilot. Lean back, watch the whole fall like a short film, and take over whenever you want.
>
> 11. DETAILS THAT ARE EASY TO MISS
>
> Your first run goes by in a panic. On the second one you can look around.
>
> Color tells you who is who
> Your suit has orange accents. Mira's are teal. Her name on screen is teal too. Even in a mess of smoke, fire and debris, your eye knows instantly which one is you and which one is her.
>
> The game runs on two colors
> Cold blue: space, clouds, ocean. Hot orange: fire, smoke, shield, prompts. If it's orange, it matters.
>
> The horizon
> At 70 km it's curved, with a thin blue line of atmosphere above it. It flattens as you fall. You can sense your altitude without reading the number.
>
> The station doesn't disappear
> It falls with you. Look far down into the eye of the hurricane and you'll see that same ring, broken and burning.
>
> The light
> At the start the sun comes in from the side and everything shines. In the eye it fades. Under the clouds there's one patch of light left on dark water. The picture gets darker exactly as the tension goes up.
>
> The signature
> The author's handle isn't tucked away in a credits screen. It's on the astronaut's backpack and across the parachute. Possibly the best placement of a username in browser game history.
>
> 12. SCORING CHEAT SHEET
>
> Save this if you're going for a record:
>
> → Flying in the smoke: about 60 points per second
> → Near miss: 150 to 500
> → Clean jump: +200
> → The catch: 1,500, plus about 700 per kilometer to spare
> → Good chute opening: +500
> → Landing on the deck: 2,000 to 3,000
> → Landing in the water: up to 1,000
>
> What that means in practice:
>
> The two most valuable single moments are a high catch and a precise landing. Catch her at 5 km and you get about 3,950. Catch her at 3 km and you get about 2,550. That's a 1,400-point difference, and most of it comes down to staying in the smoke.
>
> One perfect touchdown on the H is worth as much as six perfect near misses.
>
> But don't write off the near misses. You can collect close to twenty of them in one run.
>
> 13. 8 TIPS BEFORE YOUR FIRST RUN
>
> 1) Hold Space from the first second. There's almost no reason to brake on the shield.
>
> 2) Watch the smoke, not Mira. The trail winds around, and if you fly straight at her you'll keep falling out of it.
>
> 3) When you see a circle, get out of it, but not too far. Passing close gives you a push.
>
> 4) Don't get greedy with two tears in your suit. The third one ends the run. Losing 300 points beats losing everything.
>
> 5) Made it to the eye with damage? Breathe. One tear will close.
>
> 6) At 150 meters, relax your finger. At 15 meters, be ready to let go.
>
> 7) The moment you catch her, start thinking about the parachute. Celebrate on the deck.
>
> 8) Stuck? Press C and watch the autopilot once. The flight path will click.
>
> Keys: C autopilot, M sound, P pause, R restart, H hide text.
>
> H is for anyone recording video. With the interface gone, it looks like a trailer.
>
> 14. 7 CHALLENGES FOR WHEN SURVIVING GETS BORING
>
> Level 1. First catch
> Catch Mira. Any altitude, any score.
>
> Level 2. Dry landing
> Touch down on the deck, not in the water.
>
> Level 3. Clean suit
> Not one hit from orbit to ocean.
>
> Level 4. No head start
> Catch her on your first attempt, before the game starts moving her closer.
>
> Level 5. Higher than the autopilot
> Catch her above 7.2 km. You'll have to practically live in the smoke.
>
> Level 6. Sniper
> Land closer than 0.8 meters from the center of the H.
>
> Level 7. Human vs machine
> Score more than 19,282.
>
> I like the subtext of that last one. An AI wrote the game. The autopilot inside it is code too. And the one who has to beat it is you, with a mouse and a space bar.
>
> 15. HOW CLOSE IS THIS TO REALITY?
>
> It's an arcade game, obviously. But these numbers didn't come out of nowhere. Compare:
>
> Starting speed
> In the game: 28,042 km/h.
> In reality: the ISS travels at about 27,600 km/h.
> You begin at almost exactly orbital speed.
>
> Jump altitude
> In the game: roughly 39 to 41 km.
> In reality: Felix Baumgartner jumped from about 39 km in 2012. Alan Eustace went higher in 2014, above 41 km.
> The freefall stage starts right where the real human records are.
>
> The sound barrier
> Baumgartner passed 1,350 km/h and became the first person to break the sound barrier in freefall.
> In the game you cross the same line, just in the opposite direction.
>
> Cloud tops
> In the game: around 15 km.
> In reality: the clouds of a powerful hurricane reach about that high.
>
> Braking with your body
> In the game: let go of Space, your character spreads out, your speed drops.
> In reality: skydivers do exactly this. Belly down, a person falls at around 190 to 200 km/h. Head down, much faster. That's how they catch up with each other in the air.
>
> A person riding a heat shield
> Sounds completely made up? In the early 1960s General Electric proposed a system called MOOSE. It was an emergency kit meant to bring a single astronaut home from orbit without a spacecraft: heat shield, foam, parachute. It never became an operational system.
> Nobody was planning to do it standing up, though. That part belongs to the game.
>
> 16. THE TECH, IN PLAIN ENGLISH
>
> You see graphics like this and your first guess is Unreal, or at least Three.js.
>
> It's neither.
>
> The author's own description is short: raw WebGL2, no engine, no libraries, one file.
>
> If you don't write code, here's what that means.
>
> Normally a game developer starts with an engine. It already knows how to draw light, shadows, fire and particles. You build your scene out of ready-made blocks.
>
> With raw WebGL2 there are no blocks. There's a graphics card, and you have to explain everything to it yourself:
>
> • how light passes through the atmosphere and leaves a thin blue band on the horizon
> • what a field of clouds looks like all the way to the edge of the world
> • how a hurricane spins
> • how the rim of a heat shield burns
> • how a person's arms move when they're balancing on a board
> • how a space station comes apart
> • what an impact, thunder, a parachute and a wave sound like
>
> And all of it fits in 257 KB.
>
> For scale:
>
> → one mp3 song: about 4 to 5 MB, or roughly 17 of these games
> → an average web page today: a couple of megabytes, or roughly 10 of these games
> → a modern blockbuster game: 100+ GB, or about 400,000 of these games
>
> That last comparison isn't fair, since big games hold dozens of hours of content. It's still a great number.
>
> To run it you need a current version of Chrome, Edge, Firefox or Safari. There are touch prompts in the game, but the page itself recommends a computer. A decent graphics card helps, because this really does push the hardware.
>
> 17. WHY OPUS 5.6, AND WHY NOW
>
> Look at the dates.
>
> → December 21, 2026: Anthropic releases Claude Opus 5.6
> → December 22, 2026: The Long Way Down goes live on Ryan's site
>
> One day.
>
> The headline improvements in Opus 5.6 include vision, spatial awareness, 3D and front-end work. Now think about what this game needs: a 3D scene, a camera, movement through space, shaders, an interface. It's nearly the same list.
>
> The price didn't change from Opus 5.5 either: $4 per million input tokens and $20 per million output tokens.
>
> And here's what the last six months look like:
>
> → July 2026. Matt Shumer shows Claude of Duty, a browser shooter built by Opus 5. About 55,000 lines of code, Three.js, millions of views, and a crowd of people who refuse to believe it.
>
> → October 2026. Simon Willison asks Opus 5.5 for a game about appreciating trees. One prompt, 3 hours and 7 minutes, done. He calls it an inflection point for vibe coding games.
>
> → November 2026. Fable 5.2 builds a shooter from a single prompt: 8 hours of work and about $550.
>
> → December 2026. The Long Way Down. No Three.js at all.
>
> Notice how the question keeps changing. In summer everyone asked: does it even run? In autumn they asked: is it fun? Now I want to ask: why did it get to me?
>
> That's a question you ask about games. Not about demos.
>
> 18. WHERE THE AUTHOR CAME FROM
>
> Things like this don't come out of nowhere. A few stops on Ryan Sael's road over the last few months:
>
> → September. He asks Opus 5.5 to show him what's inside the buildings it runs in. He gets an interactive 3D data center: 1 hour 53 minutes, one shot, $38.99 in API costs.
>
> → October. Gigacity, an endless procedural city you can fly through in a browser. All code.
>
> → Autumn. Interactive explainers about the natural world: earthquakes, lightning, plant roots.
>
> → December 22. The Long Way Down. Several other new pieces land on his site the same day.
>
> See the pattern? First explanations. Then a world. Then a game with a story.
>
> From the outside it looks like the magic of a new model. What it really looks like to me is a new model plus a person who has been practicing how to give it the right problems.
>
> If you want to try it yourself, start with three things:
>
> 1) Describe the feeling, not the features. "You're falling, and you have to let go at the right moment" is more useful than a list of forty bullet points.
> 2) Pick one hard constraint. One file, one button, or one minute.
> 3) Play every version yourself. A model can check whether the code works. Only you know whether you're having fun.
>
> 19. WHAT THIS IS NOT
>
> So this doesn't read like an ad:
>
> • It's a short game. One fall, one scenario. There's no 20-hour campaign.
> • You're chasing your own best score.
> • It may stutter on weak hardware.
> • I don't know how much time, how many tokens or how many revisions it took. The page doesn't say, so I'm not going to invent a pretty number.
> • The model didn't wake up one morning wanting to make a game about falling into a hurricane. There's a person with taste behind this.
>
> That last point matters.
>
> Ryan Sael has spent years on 3D and the creative web. His site is full of interactive work: games, worlds, visual explanations. He knows what a good frame looks like, and he knows when to say "no, do it again".
>
> Give the same model to somebody who doesn't care and you'll get a cube jumping on other cubes.
>
> A model can write the code. Somebody still has to care that Mira makes it home.
>
> 20. 5 THINGS WORTH STEALING
>
> Even if you never make a game.
>
> 1) One sentence instead of a pitch deck.
> "Catch her before the sea does." If your idea won't compress like that, it isn't ready.
>
> 2) One mechanic, taken all the way.
> There's one button here, and it covers diving, jumping, braking and the parachute. Don't add a sixth feature until the first one is perfect.
>
> 3) Show the future, not just the present.
> A scale with a CATCH mark beats a timer. People care more about where they're heading than about how much time has passed.
>
> 4) Failure should teach.
> Not "you lost", but "you were in the smoke 40% of the way, and it's three times faster in there". That's the difference between a game people close and a game people restart.
>
> 5) Constraints make work memorable.
> No engine, no libraries, one file. That's the line that makes people forward the link.
>
> 21. QUESTIONS YOU'RE ABOUT TO ASK
>
> Is it free?
> Yes. Open the link from the first comment and you're playing.
>
> Do I need to install anything?
> No. There isn't even a sign-up.
>
> Does it work on a phone?
> There are touch prompts: hold your finger down to dive, lift it to brake. But open it on a computer if you can.
>
> I get a black screen and a message about WebGL 2.
> Update your browser and check that hardware acceleration is turned on.
>
> Is this an AI-generated video?
> No. It's a regular program. AI wrote the code, and your graphics card draws every frame live as you move the mouse.
>
> So the human did nothing?
> The idea, the taste, the selection and the decision that it's finished didn't go anywhere.
>
> Will AI take game developers' jobs?
> Honest answer: nobody knows. But one thing is already visible. Small, strange, personal games that nobody had a budget for can now exist. A game about surfing a heat shield over a hurricane was never going to survive a pitch meeting at a big publisher.
>
> Is it long?
> No, it's one fall from orbit to deck. The danger is that you won't stop at one.
>
> 22. WHO SHOULD OPEN THIS
>
> → You love Gravity and Interstellar: open it for the first ten seconds
> → You love chasing high scores: open it for the landing
> → You write code: open it and remember there's no Three.js in there
> → You design things: look at how little text is on screen and how much it explains
> → You don't believe in AI games: open it first, then tell me what you think
> → You just have a coffee break: that's enough time
>
> 23. THE WHOLE THING IN NUMBERS
>
> 70 km of altitude
> 28,042 km/h at the start
> Mach 26
> 1,390 meters to Mira
> 41 km, where you can jump
> 15 km, where the eye begins
> 7.2 km, where the autopilot caught her
> 0.8 m from the center of the H
> 3 hits and your suit is gone
> 1 button
> 1 file
> 257 KB
> 0 engines
> 0 libraries
> 1 person to catch
>
> A year ago that list would have read like a small studio's project plan.
>
> Today it's a browser tab.
>
> And the most interesting part isn't that AI learned to write shaders. It's that somewhere in the last hundred meters you forget who wrote them. You're just watching a small figure up ahead and trying to let go of a button at the right moment.
>
> Play: link in the first comment
> Author: @RyanSael
> Model: Claude Opus 5.6
>
> Then drop two numbers in the replies:
>
> 1) the altitude where you caught her
> 2) how many meters you landed from the H
>
> Autopilot runs don't count.
>
> Save this post so you don't lose the scoring cheat sheet. And send it to the friend who still says AI can only make Snake.
