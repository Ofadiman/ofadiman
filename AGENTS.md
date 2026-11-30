# Tooling

This project uses mise to install global tools.

Run all commands for these tools through `mise exec --`. For example, use `mise exec -- pnpm run build:pdf`. Agent shells don't activate mise automatically, so bare commands can resolve to other installed versions.
