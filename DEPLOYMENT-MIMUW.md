# KN SPA production snapshot — 2026-12-10

Snapshot copied from the live MIMUW server to the Test branch. The website and admin panel run from knspa-web-source; Apache uses gateway.cgi to forward requests to the local Node service. Public media are hosted on Cloudinary.

content-snapshot/ contains current public website data, including published member profiles, selected portrait URLs, projects, published articles and partners. Unpublished biographies, unpublished social links, inactive members, unpublished articles, credentials, environment files, databases, sessions and contact messages are excluded. A full private database backup must be kept separately on the server; these public JSON exports are not an automatic database restore.

The snapshot includes the mobile language switch, current project wording, editable member profiles and social icons, uniform portrait frames with project/club placeholders, and fitted photo previews inside articles and galleries. Article thumbnails and team portraits keep their usual navigation. Photo previews have arrows and an X close control, without additional zoom.
