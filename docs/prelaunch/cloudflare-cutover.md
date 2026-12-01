# Cloudflare Pages cutover for gapinter.org

This is an owner execution runbook for a separately approved production release. Keep OVHcloud as registrar and email provider. Cloudflare becomes the authoritative DNS provider because Cloudflare Pages requires it for the apex domain. Keep the Vercel project and current domain assignments available for recovery.

## Current public DNS baseline

Read on December 1, 2026. Recheck and export the complete authoritative OVH zone immediately before cutover. These observations cannot substitute for the zone export.

| Record | Current observed value |
| --- | --- |
| Nameservers | `dns103.ovh.net`, `ns103.ovh.net` |
| DNSSEC | Parent DS present, key tag `680`, algorithm `8`, digest type `2` |
| Apex web A | `64.29.17.1`, `216.198.79.1` |
| Apex web AAAA | None observed |
| WWW web CNAME | `602a6bc2cfaab56a.vercel-dns-017.com.` |
| Apex MX | `1 mx0.mail.ovh.net.`, `5 mx1.mail.ovh.net.`, `50 mx2.mail.ovh.net.`, `100 mx3.mail.ovh.net.` |
| Apex SPF TXT | `v=spf1 include:mx.ovh.com ~all` |
| DKIM CNAME | `ovhmo-selector-1._domainkey` → `ovhmo-selector-1._domainkey.5126074.eh.dkim.mail.ovh.net.` |
| DKIM CNAME | `ovhmo-selector-2._domainkey` → `ovhmo-selector-2._domainkey.5126075.eh.dkim.mail.ovh.net.` |
| DMARC | No public TXT answer at `_dmarc.gapinter.org` during the check. Verify against the full zone and preserve any existing policy. Any new policy is a separate email change. |

## Stage DNS while keeping the old site live

1. In **OVHcloud Manager → Web Cloud → Domain names → gapinter.org → DNS zone**, export or copy the full zone, including record names, values, priorities, and TTLs. Record the current DNS servers and DNSSEC state. Record the working Cloudflare Pages production deployment ID and Git commit, and keep the existing Vercel deployment record. Confirm the installation and authorized preview on the Pages project [see launch readiness](launch-readiness.md).
2. In Cloudflare, add `gapinter.org` as a zone on the **same account** as the Pages project. Import or enter the OVH records. Review all records manually. Keep the original Vercel A and WWW CNAME values **DNS only** during this first stage. Cloudflare assigns its own authoritative NS/SOA, so keep the OVH nameservers in the rollback record instead of copying them as apex NS entries. Preserve any child-zone delegations.
3. Match all OVH mail records and priorities against the export. Copy MX, SPF, both DKIM selectors, any DMARC, mail discovery and autoconfiguration records, service verification, and any other mail-related TXT, CNAME, A/AAAA or SRV records. Keep mail-related address and CNAME records **DNS only**. Preserve non-web records such as verification TXT. Review CAA for Pages certificate issuance before any change. Compare Cloudflare's assigned authoritative nameserver answers with the old zone.
4. In OVHcloud Manager, use the domain's **DNSSEC** settings to disable the old configuration and wait until the parent DS no longer resolves. Then use **DNS servers** to replace only the authoritative nameservers with the exact Cloudflare pair shown for the new zone. Leave OVH as registrar and leave OVH mail products in place. Keep the old zone available. [Cloudflare nameserver setup](https://developers.cloudflare.com/dns/zone-setups/full-setup/setup/) · [Cloudflare DNSSEC migration guidance](https://developers.cloudflare.com/dns/dnssec/)
5. Wait for the zone to become Active and verify both web hosts still reach the old site. Compare MX, SPF, DKIM, and any DMARC across resolvers. Send and receive a test message with an external mailbox and inspect the SPF/DKIM/DMARC results. Once the new zone is active and stable, enable Cloudflare DNSSEC and publish only Cloudflare’s new DS values at OVH. Verify DNSSEC resolves before moving on.

## Connect the public website only after separate approval

6. Complete legal and privacy approvals and confirm the production deployment chosen for launch. Check that Pages production still tracks `main`, and that Cloudflare Access protects the preview aliases. Verify the approved production release on `gap-international.pages.dev` before changing web records. Keep email delivery on OVHcloud.
7. In **Cloudflare → Workers & Pages → gap-international → Custom domains**, select **Set up a custom domain** for `www.gapinter.org` and then for `gapinter.org`. Use the project’s production hostname `gap-international.pages.dev` as the Pages destination. Follow the in-project prompts before editing DNS. Replace only conflicting website A/AAAA/CNAME records for the respective host with the Pages records Cloudflare requests or creates. The apex uses Cloudflare's CNAME flattening. Never point either public hostname to a branch or deployment preview. Leave mail and verification records in place. [Cloudflare Pages custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/)
8. Wait until both custom domains show **Active** and have valid HTTPS certificates. Make `https://www.gapinter.org` the canonical host. If the apex also serves pages, configure an apex-only permanent redirect preserving the path and query string after both hosts work. Check both hosts, deep links, the sitemap, metadata, brochures, both languages, and the inquiry draft. Repeat the external email send/receive check. Verify the private preview still challenges signed-out requests.

## Rollback

- **Application problem on Pages.** In the project's **Deployments** tab, use **Rollback to this deployment** on the recorded healthy production deployment. Verify both domain aliases and the actual content before reattempting release. [Pages rollbacks](https://developers.cloudflare.com/pages/configuration/rollbacks/)
- **Website or certificate cutover problem.** Keep Cloudflare nameservers and all mail records in place. Disable any new apex redirect. If necessary, detach the two custom domains from Pages so it releases conflicting records. Restore only the prior Vercel apex A records and WWW CNAME as DNS-only records using the exact snapshot. Confirm both Vercel domains and certificates, then repeat web and mail checks.
- **DNS delegation problem.** Use this only if correcting the Cloudflare zone cannot recover service. Confirm the preserved OVH zone is complete. If Cloudflare DS has been published, remove it at OVH and wait until the parent stops serving it. Restore the original OVH nameservers, verify web and email from multiple resolvers, then re-enable OVH DNSSEC using the correct OVH key. Allow for cached delegation and DS records. Leave both zones available during the recovery.
