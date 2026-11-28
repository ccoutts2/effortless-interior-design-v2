# Roadmap: future data models

The database holds business data only (editorial content lives in Sanity). These models are
**documented, not built**. Each is added by its own migration when the feature is built.

| Model                                                | Purpose                                                                   | Likely trigger                  |
| ---------------------------------------------------- | ------------------------------------------------------------------------- | ------------------------------- |
| `Member` (or `role = member` on `User` plus profile) | Paying Home Schooled members, if the membership moves in-house from Podia | Membership launch on-site       |
| `Subscription`                                       | Stripe subscription id, status, plan, renewal date                        | In-house membership billing     |
| `ClientProject`                                      | A remote design client's project (rooms, tier, stage)                     | Remote design Project Dashboard |
| `ProjectDocument`                                    | Floor plans, photos, presentations for a client project (Netlify Blobs)   | Project Dashboard               |
| `Message`                                            | Comments and feedback between Holly and a client                          | Project Dashboard               |

Rules for adding them: create the migration on the Neon `dev` branch, test with `npm run test:db`,
and apply to production only with explicit consent (`RUN_PRODUCTION_MIGRATIONS=yes`).
