---
title: a bulletin board inside zcash memos
description: zatboard treats 512-byte shielded memos like a small filesystem. here is how the pieces fit, and what it deliberately does not do.
date: 2026-12-16
tags: zatboard, zcash, memos
---

most chat apps hide the transport. zatboard makes the transport part of the design. it is a filesystem-style bulletin board and chat that runs over zcash shielded memos.

the current release is v0.3.0 on testnet. mainnet waits for a 72-hour soak on a host that stays up.

## how a board works

a coordinator runs the board. it owns a zcash wallet, a sqlite database in WAL mode, and a cursor that tracks which memos it has already ingested. a `poll` run ingests new memos, handles commands and writes replies. in production that run sits on a systemd timer.

members use a small cli. it keeps one wallet and one session token per board in `~/.zatboard/boards/<name>.conf`. every command is a memo, so the member pays the network fee for each one.

the common commands look like this:

```sh
zatboard ls --path / --board demo
zatboard write --path /board/hello.txt --data "hello" --board demo
zatboard chat --path /board --text "hello" --board demo
zatboard history --path /board --limit 20 --board demo
```

## the 512-byte constraint

every request and reply is an envelope inside a zcash memo. a memo holds 512 bytes, so zatboard uses base64url text that zingolib can read back. the envelope body is limited to 346 bytes. a response page carries 340 bytes.

the current limits are small on purpose:

- a file holds at most 200 bytes in v0.2
- a path can use 96 bytes and go six levels deep
- a name is 32 bytes, and display names are 3 to 32 characters

larger responses are split into pages. the client fetches pages as it needs them and removes duplicates by request id and page number. chunked files are planned for v1.1, not shipped yet.

## access is invite-only

there is no public registration path. an admin creates a one-time invite code and sends it out of band. the database stores only a hash of the code, not the code itself.

after joining, a member logs in through a challenge. the coordinator sends a random challenge to the member's shielded address. the member returns it and gets a session token. the raw token stays in a local file with mode 0600. session tokens and invite codes are stored as SHA-256 hashes on the coordinator.

paths work like a small unix filesystem. reads need permission on every ancestor. writes need permission on the parent and the target. every mutation writes a row to an audit table.

## what it is not

zatboard is careful about its limits. it is not end-to-end encrypted. the coordinator decrypts and stores every command, reply and chat line, and whoever controls the coordinator can read the board.

it is not anonymous. a public indexer sees the coordinator's network address and wallet queries.

it is not a file store yet, since a file holds at most 200 bytes. it is not federated, since each coordinator runs an independent board with no discovery, shared identity or cross-board search. and it is not on mainnet yet.

those constraints are the interesting part. a 512-byte memo is enough for a useful command if the protocol stays small. the [zatboard readme](https://github.com/DavidIfebueme/zatboard) has the full protocol, threat model and runbook.
