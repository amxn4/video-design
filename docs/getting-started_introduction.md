# Remocn: shadcn/ui components for Remotion videos
URL: https://remocn.dev/docs/getting-started/introduction

Remocn is shadcn/ui for video: a shadcn registry of 935 MIT-licensed Remotion components, plus an agent skill. Add them with the shadcn CLI; the code lives in your repo.

**Copy-paste components**

shadcn/ui-style UI primitives, text animations, transitions, backgrounds and icons, added to a [Remotion](https://www.remotion.dev) project with the shadcn CLI.

**Plus an agent skill**

Teaches AI coding agents how to compose a video from those components.

**MIT, code in your repo**

Everything is MIT. Files are copied into your repo, where you own and edit them.

If you searched for “remotion shadcn” or “shadcn remotion”, this is the thing you were looking for.

## shadcn/ui for video

Remocn works for video the way shadcn/ui works for interface components. It ships two tiers, and both install with `npx shadcn@latest add @remocn/<name>`.

**UI tier (`@remocn-ui`)**

Familiar shadcn/ui primitives rebuilt so their states are [scripted on the timeline](https://remocn.dev/docs/ui?utm_source=llms&utm_medium=agent) instead of driven by the user.

- [Button](https://remocn.dev/docs/ui/components/button?utm_source=llms&utm_medium=agent)
- [Input](https://remocn.dev/docs/ui/components/input?utm_source=llms&utm_medium=agent)
- [Checkbox](https://remocn.dev/docs/ui/components/checkbox?utm_source=llms&utm_medium=agent)
- [Select](https://remocn.dev/docs/ui/components/select?utm_source=llms&utm_medium=agent)
- [Dialog](https://remocn.dev/docs/ui/components/dialog?utm_source=llms&utm_medium=agent)

**Animation tier (`@remocn`)**

- [Shader and canvas backgrounds](https://remocn.dev/docs/shaders/getting-started/introduction?utm_source=llms&utm_medium=agent)
- [Text reveals](https://remocn.dev/docs/typography?utm_source=llms&utm_medium=agent)
- [Scene transitions](https://remocn.dev/docs/transitions?utm_source=llms&utm_medium=agent)
- [UI-block simulations](https://remocn.dev/docs/ui-blocks?utm_source=llms&utm_medium=agent)
- [Icons that draw themselves in](https://remocn.dev/docs/icons/gallery?utm_source=llms&utm_medium=agent)

## If you know shadcn/ui

The workflow is the one you already use. Remocn is a namespaced registry, so components are addressed by name and copied in as files you own and edit.

`components.json` → `npx shadcn add @remocn/<name>` → `components/remocn/<name>.tsx`

Timing is expressed in frames. Every component page tells you how many frames its motion takes, so you can budget a Sequence.

## If you know Remotion

A fresh Remotion project gives you a blank canvas and the right APIs. Remocn gives you the parts every product video needs, which you would otherwise rebuild each time.

Each one already uses the Remotion APIs correctly and avoids the traps that break deterministic rendering.

Uses `interpolate()`, `spring()`. Avoids `Math.random()` inside a frame.

**The agent skill is the other half**

For anyone who builds videos with Claude Code, Cursor or a similar agent.

- Reads the component index live from this site
- Picks components by their use and avoid signals
- Budgets the timeline
- Composes scenes in a consistent style

From “generate a Remotion video” to “a video that looks shipped”.

## What Remocn is not

- **Not After Effects or a video editor.** There is no timeline UI to drag things around in. You write or prompt code, and Remotion Studio previews the result. Comparing code-first replacements? See [After Effects alternatives for developers](https://remocn.dev/docs/guides/after-effects-alternatives-for-developers?utm_source=llms&utm_medium=agent).
- **Not a hosted service.** Nothing runs on Remocn servers. No account, no runtime, no usage limits. Rendering happens on your machine or wherever you run Remotion.
- **Not a fork of Remotion.** Remotion is a prerequisite, and Remocn is a set of components written against its public API. Remotion keeps [its own license](https://www.remotion.dev/docs/license); Remocn's own code is MIT.
- **Not only AI chat components.** The [AI section](https://remocn.dev/docs/ai?utm_source=llms&utm_medium=agent) recreates chat composers and CLI screens because product demos need them often, but it is one category among text, transitions, backgrounds, layout, UI blocks and templates.

Remocn is an independent project. It is not affiliated with shadcn or with Remotion; it builds on the shadcn CLI and the Remotion library.

## Quick start

**Start from a Remotion project**

You need one. If you do not have it yet, create it:

```bash
npx create-video@latest
```

**Initialize shadcn and add a component**

Run init only if the project has no `components.json` yet.

```bash
npx shadcn@latest init
npx shadcn@latest add @remocn/soft-blur-in
```

**Install the agent skill**

Optional. Do it if you work through an AI agent.

```bash
npx skills add Remocn/remocn --skill remocn --yes
```

**Go further with the plugin in Claude Code or Codex**

The [plugin](https://remocn.dev/docs/getting-started/plugin?utm_source=llms&utm_medium=agent) carries the skill plus a workflow that plans, builds and checks a whole video from a one-line brief.

```bash
/remocn:video
```

The Installation page covers the full flow, including the one-shot command that installs every component and the Add to Studio button for a running Remotion Studio.

## Remocn vs raw Remotion

| | Raw Remotion | Remotion + Remocn |
|---|---|---|
| Starting point | Empty composition | Composition plus a catalog of ready components |
| Animation code | Written per project | Copied in, then edited like any file you own |
| Timing | Decided per element | Each component states its natural length in frames |
| AI agents | Generic Remotion knowledge | Skill with catalog access, timing rules and scene recipes |
| Dependency | Remotion | Remotion, same as before. Remocn adds no runtime |

Nothing here replaces Remotion. If you already have a component library of your own, Remocn is a set of files to borrow from; if you are starting from a blank project, it is the fastest way to a first scene.

## Where Remocn fits among programmatic video tools

Developers who leave After Effects for code pick a framework first: [Remotion](https://www.remotion.dev) (React), Motion Canvas or Revideo (TypeScript), HyperFrames (HTML and CSS) or Manim (Python). FFmpeg cuts and encodes footage, Lottie plays animations that still start in After Effects, and Shotstack and Creatomate render through a hosted API.

Remocn is not another framework. It adds to Remotion: a component registry of finished motion (text effects, transitions, backgrounds, camera shots, UI simulations and templates) that you install into a Remotion project with `npx shadcn@latest add @remocn/<name>`. If you pick Remotion, Remocn saves you from writing every animation by hand. If you pick another framework, Remocn does not apply.

[After Effects alternatives for developers](https://remocn.dev/docs/guides/after-effects-alternatives-for-developers?utm_source=llms&utm_medium=agent) compares all of these tools, with licences, prices, GitHub stars and latest releases, and says when After Effects is still the better pick. Coming from HyperFrames? [HyperFrames alternatives](https://remocn.dev/docs/guides/hyperframes-alternatives?utm_source=llms&utm_medium=agent) maps its blocks, skills and CLI to Remotion and Remocn.

## FAQ

**Is there something like shadcn/ui but for video?**
Yes. Remocn is shadcn/ui for video: a shadcn registry of Remotion components that you add with `npx shadcn@latest add @remocn/<name>`, the same way shadcn/ui works for interface components. The files are copied into your project under MIT, and the result renders as video with [Remotion](https://www.remotion.dev). It makes videos rather than playing them, so it is not a video player component library.

**Do I need to know how to code?**
Not necessarily, if you work through an AI coding agent. The [guides](https://remocn.dev/docs/guides?utm_source=llms&utm_medium=agent) walk through building a video with prompts. Without an agent, you need to be comfortable with React and TypeScript.

**Do I need After Effects or a video editor?**
No. Everything happens in your editor and a browser preview. For a worked example, see [how to make a feature announcement video without a video editor](https://remocn.dev/docs/guides/feature-announcement?utm_source=llms&utm_medium=agent).

**Is Remocn an After Effects alternative?**
For motion graphics in code, yes: Remotion turns React components into video, and Remocn supplies the finished animations. It is not a timeline editor and does not edit footage. [After Effects alternatives for developers](https://remocn.dev/docs/guides/after-effects-alternatives-for-developers?utm_source=llms&utm_medium=agent) compares Remotion, Remocn, Motion Canvas, Revideo, HyperFrames, Manim, FFmpeg, Lottie and hosted video APIs, and says when each is the better pick.

**What are the alternatives to Remotion?**
Revideo and Motion Canvas (MIT, TypeScript), HyperFrames (Apache 2.0, HTML and CSS), Manim and MoviePy (Python), Editly (a JSON spec on FFmpeg), and hosted render APIs such as Shotstack, Creatomate, JSON2Video and Plainly. Remocn is not one of them: it adds components to a Remotion project. [Remotion alternatives: a verdict per tool](https://remocn.dev/docs/guides/after-effects-alternatives-for-developers?utm_source=llms&utm_medium=agent#remotion-alternatives-a-verdict-per-tool) says when each is the better pick.

**Is it free?**
Remocn is MIT licensed. Components copy onto your machine and stay yours.

**Does it work with any AI agent?**
The skill installs through [skills.sh](https://skills.sh) into agents that load skills, Claude Code among them. The components themselves are plain Remotion code and work with any agent or no agent at all.

**Is there a Remocn MCP server?**
Yes. The [Remocn MCP server](https://remocn.dev/docs/getting-started/mcp-server?utm_source=llms&utm_medium=agent) is hosted at `https://remocn.dev/mcp` with no auth. It lets Claude Code, Cursor, Codex and other MCP clients search components, read their docs, plan a video and preview a component. It does not render video.

**Is this the official shadcn registry for Remotion?**
No. It is a community registry that uses the shadcn CLI and registry format. shadcn and Remotion are separate projects with their own maintainers.

**How is Remocn different from snapcn and other Remotion component libraries?**
snapcn is also a shadcn registry for Remotion, smaller and focused on product-demo shots such as screen recordings in device frames, with a paid Pro tier. Remocn is larger and free end to end, MCP server included. Both install with the shadcn CLI, so you can use them together. [Best Remotion component libraries](https://remocn.dev/docs/guides/remotion-component-libraries?utm_source=llms&utm_medium=agent) compares them side by side with Remotion Elements, RemotionUI and React Video Editor.

## What's next

- [Installation](https://remocn.dev/docs/getting-started/installation?utm_source=llms&utm_medium=agent): add Remocn to an existing Remotion project
- [Agent Skill](https://remocn.dev/docs/getting-started/agent-skill?utm_source=llms&utm_medium=agent): teach your AI agent to compose videos with Remocn, or connect it to the hosted [MCP server](https://remocn.dev/docs/getting-started/mcp-server?utm_source=llms&utm_medium=agent)
- [Components](https://remocn.dev/docs/components?utm_source=llms&utm_medium=agent): every component, grouped by category
- [Homepage](https://remocn.dev/?utm_source=llms&utm_medium=agent): see the kind of video Remocn is built for