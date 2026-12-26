# Advaith R Pai · Portfolio

Next.js App Router portfolio with local MDX projects and posts. Production tracks `master`.

## Local setup

Use Node 24 and pnpm 11.25.0. From the repository root run the following.

```sh
pnpm install --frozen-lockfile
test -e .env.local || cp .env.example .env.local
pnpm dev
```

Open http://localhost:3000. Keep credentials in the ignored `.env.local` or in the host's environment settings. Restart the server after changing local configuration.

## Release configuration

- Set `SITE_URL` to the final public HTTPS origin for canonical links, the sitemap, RSS and the text index. Rebuild after changes.
- For email, configure `RESEND_API_KEY`, a verified bare sender address in `RESEND_FROM_EMAIL` and the authorised inbox in `CONTACT_EMAIL`. Production also needs `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` for shared rate limiting. The direct email fallback remains available without these settings.
- On Vercel expose system environment variables. Leave `CONTACT_TRUSTED_IP_HEADER` unset. Other hosts require a trusted proxy that overwrites the chosen header with a single client IP.
- Enable Web Analytics and Speed Insights separately in Vercel. Set the corresponding flags in `.env.example` to `true` in the Production environment only. The homepage report and visitor count additionally require a server-side Vercel token and project ID, plus the team ID for team queries.
- Optional GitHub and WakaTime settings are listed in `.env.example`. Never give an untrusted preview access to production secrets.

## Verification and rollback

Run `pnpm lint`, `pnpm format:check`, `pnpm build` and `pnpm start` with the intended public origin. Inspect a preview before merging changes to `master`. Confirm the deployed commit, direct routes, résumé, media, metadata, RSS and authorised contact delivery from a signed-out session. Record the stable deployment URL and commit before each release.

If a release breaks, use Vercel's rollback control for a previously working production deployment. Verify the restored site. Correct the branch through a reviewed PR and promote the verified fix to restore automatic domain assignment. For a first deployment with no rollback target, correct the settings or source and redeploy. Keep any existing custom domain on its previous host until validation passes.
