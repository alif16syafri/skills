#!/bin/sh
# Copies deslop-ui, impeccable and antislop into .claude/skills of ONE project,
# as text, at fixed commits. Runs none of their code, and changes nothing global.
#
#   sh add-design-skills.sh /path/to/project
set -eu

project=$(cd "${1:?Give the folder of the project}" && pwd -P)
[ "$project" != "$(cd "$HOME" && pwd -P)" ] || { echo "Not in the home folder: use a project." >&2; exit 1; }
[ -e "$project/.git" ] || { echo "$project is not the root of a git repository." >&2; exit 1; }
target="$project/.claude/skills"

for name in deslop-ui impeccable antislop antislop-ui antislop-layoutmobile antislop-copywriting antislop-human; do
  [ ! -e "$target/$name" ] || { echo "$target/$name is there already. Nothing was changed." >&2; exit 1; }
done

work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT

fetch() { # repository, commit, folder
  git clone --quiet --filter=blob:none --no-checkout "https://github.com/$1.git" "$work/$3"
  git -C "$work/$3" -c advice.detachedHead=false checkout --quiet "$2"
}
fetch gwevans/skills 0215c2b578d84263fdcf993e3200d635beeb04e6 deslop
fetch pbakaus/impeccable 0e1a11e3f501388468b5d9949534f95a45dbb554 impeccable
fetch miqdadbadjuber/anti-slop 52d3fb00f8a7b66d34e0fdafd381920914e59c41 antislop

mkdir -p "$work/out"
cp -R "$work/deslop/skills/deslop-ui" "$work/out/"
cp "$work/deslop/LICENSE" "$work/out/deslop-ui/"

# Without scripts/, which downloads and starts a program.
mkdir -p "$work/out/impeccable"
cp "$work/impeccable/.claude/skills/impeccable/SKILL.md" "$work/impeccable/LICENSE" "$work/impeccable/NOTICE.md" "$work/out/impeccable/"
# The other pages need that program, are for native apps, or replace the look.
mkdir -p "$work/out/impeccable/reference"
for page in adapt animate audit clarify craft-floor critique critique-rubric distill document extract harden init layout mode-operate onboard operate optimize polish quieter shape typeset; do
  cp "$work/impeccable/.claude/skills/impeccable/reference/$page.md" "$work/out/impeccable/reference/"
done

for name in antislop antislop-ui antislop-layoutmobile antislop-copywriting antislop-human; do
  cp -R "$work/antislop/skills/$name" "$work/out/"
  rm -rf "$work/out/$name/scripts"
  cp "$work/antislop/LICENSE" "$work/out/$name/"
done
find "$work/out" -type f \( -name '*.py' -o -name '*.mjs' -o -name '*.js' -o -name '*.sh' \) -exec rm {} +

# A note below the front matter of each, and no tools without asking.
for file in "$work"/out/*/SKILL.md; do
  awk '
    /^---$/ { n += 1; print; if (n == 2) print "\n> **Changed in this copy.** Its programs and some pages are left out. The design rules of the project and the skill app-design-system win over this one. Skip each step that runs a script, installs something, or saves a setting outside the project.\n"; next }
    n == 1 && /^allowed-tools:/ { skip = 1; next }
    n == 1 && skip && /^[ \t-]/ { next }
    { skip = 0; print }
  ' "$file" > "$file.new"
  mv "$file.new" "$file"
done

mkdir -p "$target"
cp -R "$work/out/." "$target/"
echo "Added to $target:"
ls "$work/out"
