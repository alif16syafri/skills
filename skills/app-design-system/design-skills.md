# The three design skills to use with this one

This skill says how the app looks. These three find what an agent does too much of, and check the result. Use all three in every task that changes a screen.

| Skill | From | Version, commit | License |
|---|---|---|---|
| `deslop-ui` | [gwevans/skills](https://github.com/gwevans/skills) | `0215c2b` | MIT |
| `impeccable` | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | 4.13.22, `0e1a11e` | Apache 2.0 |
| `antislop`, with `antislop-ui`, `antislop-layoutmobile`, `antislop-copywriting`, `antislop-human` | [miqdadbadjuber/anti-slop](https://github.com/miqdadbadjuber/anti-slop) | 4.1.10, `52d3fb0` | MIT |

## When to use which

| Moment | Skill | For |
|---|---|---|
| Before designing | `deslop-ui`, all of it | One page of rules: less text, fewer boxes. Read it for every change |
| | `impeccable`: `reference/shape.md` | A new page or flow: what it is for, before any code |
| While building | `impeccable`: `reference/craft-floor.md` and `reference/operate.md` | An app is always the mode "operate" |
| | `impeccable`: one page that fits | `layout`, `typeset`, `distill`, `adapt`, `animate`, `harden`, `onboard` or `clarify` |
| | `antislop-layoutmobile` | A page that changes between phone and wide |
| | `antislop-copywriting` | Labels, hints, errors |
| At the end | `impeccable`: `reference/critique.md`, then `polish.md` | Look at the screenshots as someone else |
| | `antislop` with `antislop-ui` and `antislop-human` | The last check. Go through its rules one by one on the finished page |

No answer possible from the user, such as in a worker: write your assumptions where `shape` asks questions, and go on. `critique` without its program and its helper agents: look at the screenshots yourself, and say so in the result.

Open only the page that the moment needs. All of `impeccable` at once is too much to follow.

## Who wins

1. What the user asks.
2. The design rules of the project, such as `DESIGN.md`.
3. This skill, `app-design-system`.
4. `deslop-ui`, then `impeccable`, then `antislop`.

One exception between 3 and 4: for contrast, touch size, keyboard and reduced motion, the stricter rule wins, whoever has it.

These are choices here, not mistakes to fix: Lucide icons, one 8px corner size, a page with a light tint of the brand, Google Sans, dashed lines between rows, the floating bar, one font for titles and text, four text sizes. When a skill calls one of them slop, write down the finding and keep the choice.

Skip these steps of the three:

- `impeccable`: every step that runs `scripts/impeccable`, its hooks, and the pages that choose a new look (`new-work`, `bolder`, `colorize`, `overdrive`). This skill is the look.
- `antislop`: the question "during or after", because the table above answers it. Also its settings file and its folder for reports: findings go in your answer.

## Set up

In the project only, never globally. Ask the user first, and name what is missing.

```sh
sh add-design-skills.sh /path/to/project
```

[The script](add-design-skills.sh) needs only `git`. It copies the text of the skills at the commits above into `.claude/skills/` of that project, with their licenses. It leaves out their programs and adds a note to each that the project wins. When one of them is there already, it stops and changes nothing. In that case copy only the missing folders by hand from the repositories above.

Another agent than Claude Code: move the folders to where it reads skills, such as `.agents/skills/`.

- Commit the folders, so everyone in the project has the same version.
- Do not run `npx impeccable`, `npx antislop-ai` or `npx skills`. They install programs or hooks, change `CLAUDE.md`, or save settings in the home folder.
- To update: change the commits in the script, run it in an empty project, and read the difference before you copy it.

The user says no, or there is no internet: go on with this skill alone, and say in the result which checks were not done.
