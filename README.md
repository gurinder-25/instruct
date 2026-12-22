# instruct

A tiny CLI that starts Claude Code with my instruction files from
[gurinder-25/instructions](https://github.com/gurinder-25/instructions).

## Install

```bash
npm install -g @gurinder12072003/instruct
```

## Usage

```bash
instruct                   # show what it is and how to use it
instruct list              # list available instructions
instruct general           # open Claude with general.md as the first message
instruct general --print   # just print general.md (also happens when piped)
```

Opening a chat needs [Claude Code](https://code.claude.com/docs) installed and signed in.

## Development

```bash
npm install && npx tsc && npm link   # use the local copy as the global instruct
npm version patch && npm publish     # release a new version
```
