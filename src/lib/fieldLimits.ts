/**
 * Length caps for the short CMS text fields that the site shows in tight
 * places (card titles, badges, table cells). Payload checks them on every
 * save, in the admin form and through the API.
 *
 * Validation only: the Postgres adapter maps a text field to an unbounded
 * varchar whatever its maxLength, so changing these needs no migration.
 * Counted in UTF-16 units, as Payload's own `text` validator counts.
 *
 * Chosen against the live content on 2026-12-20 (longest in brackets): blog
 * title 120 (67), project name 60 (43), tag and category name 40 (19, 17),
 * technology 30 (22), project year 20 (5), "made at" 40 (8). Payload
 * validates the whole document on save, so a cap below an existing value
 * would block editing that record until it is shortened.
 */
export const FIELD_LIMITS = {
  blogTitle: 120,
  projectName: 60,
  taxonomyName: 40,
  tech: 30,
  projectYear: 20,
  projectMadeAt: 40,
} as const
