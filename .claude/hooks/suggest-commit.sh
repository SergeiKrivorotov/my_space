#!/bin/bash
# PostToolUse hook: suggests committing when there are many uncommitted changes

REPO="/Users/yevpatiy/Documents/claude"

# Count total uncommitted changes (staged + unstaged + untracked)
STAGED=$(git -C "$REPO" diff --cached --name-only 2>/dev/null | wc -l | tr -d ' ')
UNSTAGED=$(git -C "$REPO" diff --name-only 2>/dev/null | wc -l | tr -d ' ')
UNTRACKED=$(git -C "$REPO" ls-files --others --exclude-standard 2>/dev/null | wc -l | tr -d ' ')
TOTAL=$((STAGED + UNSTAGED + UNTRACKED))

# Suggest commit when 5 or more files changed
if [ "$TOTAL" -ge 5 ]; then
  echo "💾 В репозитории $TOTAL незакоммиченных изменений. Используй /commit чтобы сохранить прогресс."
fi

exit 0
