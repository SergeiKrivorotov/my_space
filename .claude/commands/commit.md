Run the following steps to commit and push all changes in the QA workspace git repository at /Users/yevpatiy/Documents/claude:

1. Run `git status` to show what has changed
2. Run `git add .` to stage all changes
3. Based on the changed files, generate a concise commit message in Russian that describes what was added or modified (e.g. "Добавлен баг-репорт BUG-003", "Обновлён тест-план TP-001", "Добавлены тест-кейсы для механики X"). Do NOT use generic messages like "update files".
4. Run `git commit -m "<message>"`
5. Check if a remote origin is configured with `git remote -v`. If a remote exists, run `git push`. If no remote is configured, inform the user and show the command to add one:
   ```
   git remote add origin <URL>
   git push -u origin main
   ```

Show the final git status after commit.
