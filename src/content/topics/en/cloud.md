---
title: 'Claude Code in the cloud'
card: 'Start a task from a browser or phone and pick up the result in the terminal.'
now:
  - 'Cloud sessions are available on Pro, Max, Ultra, Team and Enterprise seats with Claude Code.'
  - 'There is no separate charge for the virtual machine, it uses the plan limit.'
  - 'The session keeps working when your laptop is closed.'
  - 'Cloning and pull requests require GitHub.'
changes:
  - was: 'Only Pro and Max have access'
    now: 'Ultra, Team and Enterprise were added'
    how: 'In Team and Enterprise an administrator may restrict access'
  - was: 'Network levels: None, Trusted, Full, Custom'
    now: 'Three remain: None, Limited, Full'
    how: 'Instead of Trusted and Custom choose Limited and enter your domains'
  - was: 'A task is started only on the website'
    now: 'Also from the terminal, the app and the phone'
    how: 'In the repository folder run `claude --cloud "task"`'
  - was: 'It works only with GitHub, other repositories are unavailable'
    now: 'A repository from GitLab or Bitbucket can be sent as an archive, but the session cannot push the result back'
    how: 'Set `CCR_FORCE_BUNDLE=1` or use your own GitLab CI'
---

## The first launch

1. Open claude.ai/code and sign in.
2. Connect GitHub and choose the repositories.
3. Create an environment and a level of network access.
4. Describe the task.

```text title="A task for the cloud"
Check the test coverage in src/billing.
Add tests for refunds and partial payments.
When everything is green, open a pull request.
```

The repository is copied to a virtual machine. Claude works there and pushes a branch to GitHub.

## From the terminal to the cloud and back

```bash title="Terminal"
claude --cloud "Update the dependencies and fix what broke"
claude --teleport
```

`--teleport` brings a cloud session to you. You need the same account, a copy of the same repository and a clean Git state: commit or stash your edits.

## Network access

| Level | What is allowed |
| --- | --- |
| None | Nothing |
| Limited | Package registries, GitHub and domains from your list |
| Full | Any site |

Start with Limited. If the tests call an external API, add its domain, otherwise the requests will fail.

## Dependencies

If the repository is used both locally and in the cloud, install dependencies with a hook. The `CLAUDE_CODE_REMOTE` variable equals `true` only in the cloud.

```bash title=".claude/hooks/cloud-setup.sh"
#!/bin/bash
[ "$CLAUDE_CODE_REMOTE" = "true" ] || exit 0

cd "$CLAUDE_PROJECT_DIR" || exit 1
[ -f package-lock.json ] && npm ci --silent
[ -f requirements.txt ] && pip install -q -r requirements.txt
exit 0
```

Connect it in [SessionStart](../hooks-session/). For system packages use the setup script in the environment settings: its result is cached.

## Cloud or computer

| Situation | Where |
| --- | --- |
| Several independent tasks at once | Cloud |
| A small edit on the road | Cloud, from the phone |
| You need a local database, a device or secrets | Computer |
| You often look and correct as you go | Computer |

There is a third way too. `/remote-control` leaves the session on your computer, and you can steer it from the phone.

> Do not put production passwords into cloud environment variables. Create separate test keys with minimal rights.
