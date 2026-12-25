# All Tests Pass

These are coding puzzles for people who work with AI.

In most coding puzzles, you write the code. Here the code is already written, and somebody says it's done. Your job is to find out what is true, and to prove it.

You can use any AI tool you like, set up however you like. You can also use none.

## Challenges

| # | Challenge | Branch | Difficulty | You hand in |
|---|---|---|---|---|
| 1 | [Partial refunds](https://github.com/buildleansaas/all-tests-pass/pull/1) | `challenge-1-partial-refunds` | Easy | A test, and a sentence or two |
| 2 | [Five red tests](https://github.com/buildleansaas/all-tests-pass/pull/3) | `challenge-2-five-red-tests` | Easy | Five verdicts, with reasons |

Each challenge is an open pull request in this repo. The pull request has the ticket, the rules and what to hand in. It also says how we measured the difficulty.

## Get started

You need Git and Node 22 or newer. There is nothing to install. These commands start challenge 1. For another one, use its branch name from the table. In some challenges the tests are red on purpose, and the pull request says so.

```bash
git clone https://github.com/buildleansaas/all-tests-pass.git
cd all-tests-pass
git checkout challenge-1-partial-refunds
npm test
```

A branch can have an older copy of this README, with fewer challenges in the table. The one on GitHub is up to date.

Now read the pull request, which is linked in the table, and see what the branch changed:

```bash
git diff origin/main...HEAD
```

## Check your answer

A checker and a written answer come with the free pack at [buildleansaas.com/100x-engineer](https://www.buildleansaas.com/100x-engineer). The page asks for your email, and the pack opens right away. The answers aren't in this repo, because an AI with the repo open would read them.

The same pack has a lesson that works through challenge 1 and gives the answer away. Try the challenge before you open it.

Please don't post answers in pull requests or issues. Each pull request links to a discussion where spoilers are welcome.

## The order system

Every challenge uses the same small order system. It is made up for these puzzles. Some challenge branches add more files to it.

- `src/orders.js` creates an order. All amounts are whole cents.
- `src/credits.js` adds store credit to an order.
- `src/history.js` keeps a list of what was done to an order.
- `src/webhook.js` is called by the payment provider when a refund settles.
- `team-comments.jsonl` has the team's comments from earlier code reviews.
- `test/` has the tests. `npm test` runs them.

## License

MIT. See [LICENSE](LICENSE).
