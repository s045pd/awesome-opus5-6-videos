# Animation made entirely in code

An Opus 5.6 video by [@sydsachar](https://x.com/sydsachar) · [Original post with the video](https://x.com/sydsachar/status/2135321471580836303)

- **Category:** Motion graphics & films
- **Author:** [@sydsachar](https://x.com/sydsachar) (Syd)
- **Posted:** 2026-12-22 (JST)
- **Tech (from the post):** Shader · Python · Audio
- **Video length:** 80s

纯代码动画：要求完全用代码做动画、不停直到惊艳，零修改；无视频模型、无 Blender

## Prompt

No prompt text was captured from the post. See the [original post](https://x.com/sydsachar/status/2135321471580836303).

## Original post

> @claudeai opus 5.6 came out yesterday. i switched @row_bot_ai to it and typed this:
>
> "Create an animation completely in code. It should be visually stunning and sho off what row-bot can do with opus 5.6. Do not stop until you have created something that is truly stunning that will wow the viewer."
>
> this is what it made. i gave it zero notes.
>
> no video model. no blender. no game engine. no stock clips.
>
> it came up with the story, then:
>
> - wrote its own renderer in python and opengl
> - did the sea, boat, robot, whale and moon as pure maths in one glsl shader, ray marched. no 3d models
> - ran the spray, stars and galaxy as gpu particles, up to 6 million in a frame. the star sea and the galaxy are the same 5 million points moving from one shape to the other
> - put every camera move, pose and light in one python file as a function of time
> - blended 10 passes per frame for motion blur and depth of field. 4,800 frames at 4k
> - synthesised the music and sound effects in numpy, no samples, off the same cue times as the picture
> - kept rendering stills, reviewing them and fixing what looked bad. 10 rounds. even wrote a script to catch jumps between frames
>
> only things it didn't make are the logo and the fonts.
>
> 80 seconds. sound on.
