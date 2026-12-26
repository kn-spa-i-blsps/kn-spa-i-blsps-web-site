# KN SPA production snapshot — 2026-12-26

Snapshot copied from the live MIMUW server to the Test branch. The website and admin panel run from knspa-web-source; Apache uses gateway.cgi to forward requests to the local Node service. Public media are hosted on Cloudinary.

content-snapshot/ contains current public website data, including published member profiles, selected portrait URLs, projects, published articles and partners. Unpublished biographies, unpublished social links, inactive members, unpublished articles, credentials, environment files, databases, sessions and contact messages are excluded. A full private database backup must be kept separately on the server; these public JSON exports are not an automatic database restore.

The snapshot includes the mobile language switch, current project wording, editable member profiles and social icons, uniform portrait frames with project/club placeholders, and fitted photo previews inside articles and galleries. Article thumbnails and team portraits keep their usual navigation. Photo previews have arrows and an X close control, without additional zoom.

Performance optimization included: responsive Cloudinary images, original full-screen previews, inline font CSS, lazy view rendering and deferred offscreen video. Incremental language handling translates changed subtrees and attributes; full-document translation runs on language changes. Photo controls skip unchanged attributes and initialize only added subtrees.

Release verification 2026-12-26: EN/PL roundtrip on seven routes, mobile navigation, member portraits, profiles, article and gallery previews, original full-screen images, video loading/playback, growing contact textarea, dynamic text/attribute translations, no full-body scans during ordinary navigation or mutations, no observer loop, missing resource HTTP 404, and no browser JavaScript errors.
