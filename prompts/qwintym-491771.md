# Full Lamborghini Aventador SVJ in-browser (Rust/WASM + WebGPU)

An Opus 5.6 video by [@QwintyM](https://x.com/QwintyM) · [Original post with the video](https://x.com/QwintyM/status/2137590128889491771)

- **Category:** 3D scenes & worlds
- **Author:** [@QwintyM](https://x.com/QwintyM) (Maxim Esipov)
- **Posted:** 2026-12-29 (JST)
- **Tech (from the post):** WebGPU · Rust · Audio · Playable
- **Live demo:** https://lambo.qwinty.my
- **Video length:** 53s
- **Source code:** https://github.com/Qwinty/aventador-svj-webgpu
- **Link in post:** https://github.com/Qwinty/rea-car

纯代码浏览器内兰博基尼 Aventador SVJ（Rust/WASM + WebGPU）：主要用 Opus 5.6 从零打造的浏览器内兰博基尼 Aventador SVJ：含 1:1 内饰、V12 发动机缸压实时声音合成与可换挡 7 速变速箱，无外部模型与贴图，开源完整项目与 rea-car 技能。

## Prompt

No prompt text was captured from the post. See the [original post](https://x.com/QwintyM/status/2137590128889491771).

## Original post

> I created a full Lamborghini Aventador SVJ in-browser using primarily Opus 5.6.
>
> And this is not just a usual hollow 3D body. I wanted to test the limits of the frontier model and the workflow. So there's a 1-to-1 interior, V12 engine, working 7-speed gearbox you can shift. The engine is simulated down to the pressure in each cylinder, and the same simulation creates the sound.
>
> No mesh files, textures, HDRIs or audio samples. You download less than 2 MB and your browser builds more than 4800 parts and 7.5M triangles (using Rust/WASM and WebGPU), then synthesizes the V12 live. This was a 6-day project, 300+ agents and 6.4B+ tokens (mostly cached).
>
> You can explore the car, start the engine, rev it, switch the paints (there's also a Christmas mode 🎅) and use "See inside" mode to see how the engine and gearbox work:
> https://t.co/z6mS7efAug
>
> Source code of the project:
> https://t.co/0EZrsuyBAk
>
> I'm open-sourcing the FULL project and also the skill that came out of a lot of trial & error and R&D (rea-car), so now you can recreate almost ANY car.
> Anthropic gave 2x limits (till Jan 3) and OpenAI is giving a reset every day, so feel free to try it on your own favorite car.
>
> rea-car skill:
> https://t.co/hWvy2oGJQM
>
> In the thread I tell how it was built and what broke along the way 🧵👇
