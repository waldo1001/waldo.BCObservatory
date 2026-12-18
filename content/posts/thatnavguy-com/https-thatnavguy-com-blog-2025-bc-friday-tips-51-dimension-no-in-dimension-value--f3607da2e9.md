---
id: post/thatnavguy-com/https-thatnavguy-com-blog-2025-bc-friday-tips-51-dimension-no-in-dimension-value--f3607da2e9
type: post
title: "BC Friday Tips #51 Dimension No. in Dimension Value"
summary: The Dimension Value table contains a hidden Global Dimension No. field that reveals which shortcut dimension a dimension code belongs to, avoiding the need to check General Ledger Setup and improving lookup performance.
tier: community
language: en
tags:
  - dimensions
  - shortcut dimensions
  - general ledger
  - performance
  - hidden fields
system: finance
review:
  state: reviewed
  by: opus
  at: "2026-10-08T01:58:57.907Z"
  flags: []
generated:
  at: "2026-12-18T00:12:27.894Z"
  pipeline: 0.2.0
  prompts:
    extract-post: 1
  input_hash: 6e723e9842a930caf8444c77cfac9e6e0fe7a11789fd989e21fa4c007921635c
evidence:
  - kind: blog
    url: https://thatnavguy.com/blog/2025/bc-friday-tips-51-dimension-no-in-dimension-value/
    title: "BC Friday Tips #51 Dimension No. in Dimension Value"
    date: "2025-10-10"
    commit: null
    t: null
    quote: null
  - kind: blog
    url: https://thatnavguy.com/blog/2025/bc-friday-tips-51-dimension-no-in-dimension-value/
    title: "BC Friday Tips #51 Dimension No. in Dimension Value"
    date: "2025-10-10"
    commit: null
    t: null
    quote: the Dimension Value table has a hidden field called Global Dimension No.
  - kind: blog
    url: https://thatnavguy.com/blog/2025/bc-friday-tips-51-dimension-no-in-dimension-value/
    title: "BC Friday Tips #51 Dimension No. in Dimension Value"
    date: "2025-10-10"
    commit: null
    t: null
    quote: use this hidden field to find the dimension number instantly
links:
  learn: []
  objects:
    - object/table/349
    - object/page/118
  features: []
  topics: []
  localizations: []
  videos: []
  posts: []
  guidelines: []
  related:
    - to: video/XN8a2zZe2a8
      title: Become More Efficient With Background Posting
      label: possibly related
      why: both name Page 118 "General Ledger Setup"
      by: code
    - to: post/yzhums-com/71491
      title: "Business Central 2026 release wave 1 (BC28): Allow Posting From/To DateFormula (A new way to specify posting periods)"
      label: possibly related
      why: both name Page 118 "General Ledger Setup"
      by: code
    - to: post/yzhums-com/74649
      title: "Business Central 2026 release wave 1 (BC28): Show Currency Symbol/Code and Currency Symbol Position"
      label: possibly related
      why: both name Page 118 "General Ledger Setup"
      by: code
    - to: video/V2mfuDh8Kfk
      title: Comparing Segment and Dimension Setup between Dynamics GP and Dynamics Business Central (2024)
      label: possibly related
      why: both name Page 118 "General Ledger Setup"
      by: code
    - to: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/configuration-packages-faq
      title: Configuration Package FAQ for Business Central
      label: possibly related
      why: names Table 349 "Dimension Value"
      by: code
    - to: video/5zXQ_aIT03s
      title: Control When People Can Post to the General Ledger
      label: possibly related
      why: both name Page 118 "General Ledger Setup"
      by: code
    - to: https://learn.microsoft.com/dynamics365/business-central/design-details-searching-for-dimension-combinations
      title: Design details - Searching for dimension combinations
      label: possibly related
      why: names Table 349 "Dimension Value"
      by: code
    - to: post/thedynamicsexplorer-com/37202
      title: Dynamics 365 Business Central – Why isn’t Payment Tolerance being taken automatically in the Cash Receipt Journal?
      label: possibly related
      why: both name Page 118 "General Ledger Setup"
      by: code
    - to: post/duiliotacconi-com/2290
      title: Dynamics 365 Business Central 2026 Wave 2 (v29) Performance Enhancements in the Application
      label: possibly related
      why: both name Page 118 "General Ledger Setup"
      by: code
    - to: post/yzhums-com/77601
      title: "Dynamics 365 Business Central: What does “Mark Cr. Memos as Corrections” in General Ledger Setup do?"
      label: possibly related
      why: both name Page 118 "General Ledger Setup"
      by: code
post_id: https://thatnavguy.com/blog/2025/bc-friday-tips-51-dimension-no-in-dimension-value/
source_id: thatnavguy-com
source_name: That NAV Guy
url: https://thatnavguy.com/blog/2025/bc-friday-tips-51-dimension-no-in-dimension-value/
published_at: "2025-10-10T00:00:00.000Z"
author: Teddy Herryanto
full_text: false
words: 81
quotes:
  - text: the Dimension Value table has a hidden field called Global Dimension No.
    why_it_matters: Reveals the existence of an undocumented field that enables faster dimension identification
  - text: use this hidden field to find the dimension number instantly
    why_it_matters: Explains the practical benefit of using this field instead of manual lookups
code_objects_mentioned:
  - table Dimension Value
  - page General Ledger Setup
systems:
  - finance
  - administration
versions_mentioned: []
preview:
  embeddable: true
  frame_url: null
  image: https://thatnavguy.com/og/2025/bc-friday-tips-51-dimension-no-in-dimension-value.png
  image_alt: null
  image_w: null
  image_h: null
  site_name: null
  favicon: https://thatnavguy.com/favicon.svg
  probed_at: "2026-12-13T01:03:06.158Z"
---

# BC Friday Tips #51 Dimension No. in Dimension Value

[Read the post](https://thatnavguy.com/blog/2025/bc-friday-tips-51-dimension-no-in-dimension-value/) · That NAV Guy (Teddy Herryanto, MVP) · 2025-10-10 · 81 words · tier community · reviewed (checked by Opus)

> The Dimension Value table contains a hidden Global Dimension No. field that reveals which shortcut dimension a dimension code belongs to, avoiding the need to check General Ledger Setup and improving lookup performance.

## Key points

- Business Central supports 8 shortcut dimensions configured in General Ledger Setup
- Dimension Value table has a hidden Global Dimension No. field
- Using this field avoids checking General Ledger Setup separately
- Improves performance for dimension lookups

## Quotes

- "the Dimension Value table has a hidden field called Global Dimension No." (Reveals the existence of an undocumented field that enables faster dimension identification)
- "use this hidden field to find the dimension number instantly" (Explains the practical benefit of using this field instead of manual lookups)

## AL objects mentioned

As named in the post. A name that matches one object page by exact type and name links to it; the others stay as named.

- [table 349 "Dimension Value"](../../objects/table/349.md)
- [page 118 "General Ledger Setup"](../../objects/page/118.md)

## Possibly related

No source states these links: they share an object, a model read them, or a person found the same subject.

- [Become More Efficient With Background Posting](../../videos/XN8a2zZe2a8.md) — possibly related: both name Page 118 "General Ledger Setup"
- [Business Central 2026 release wave 1 (BC28): Allow Posting From/To DateFormula (A new way to specify posting periods)](../../posts/yzhums-com/71491.md) — possibly related: both name Page 118 "General Ledger Setup"
- [Business Central 2026 release wave 1 (BC28): Show Currency Symbol/Code and Currency Symbol Position](../../posts/yzhums-com/74649.md) — possibly related: both name Page 118 "General Ledger Setup"
- [Comparing Segment and Dimension Setup between Dynamics GP and Dynamics Business Central (2024)](../../videos/V2mfuDh8Kfk.md) — possibly related: both name Page 118 "General Ledger Setup"
- [Configuration Package FAQ for Business Central](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/configuration-packages-faq) — possibly related: names Table 349 "Dimension Value"
- [Control When People Can Post to the General Ledger](../../videos/5zXQ_aIT03s.md) — possibly related: both name Page 118 "General Ledger Setup"
- [Design details - Searching for dimension combinations](https://learn.microsoft.com/dynamics365/business-central/design-details-searching-for-dimension-combinations) — possibly related: names Table 349 "Dimension Value"
- [Dynamics 365 Business Central – Why isn’t Payment Tolerance being taken automatically in the Cash Receipt Journal?](../../posts/thedynamicsexplorer-com/37202.md) — possibly related: both name Page 118 "General Ledger Setup"
- [Dynamics 365 Business Central 2026 Wave 2 (v29) Performance Enhancements in the Application](../../posts/duiliotacconi-com/2290.md) — possibly related: both name Page 118 "General Ledger Setup"
- [Dynamics 365 Business Central: What does “Mark Cr. Memos as Corrections” in General Ledger Setup do?](../../posts/yzhums-com/77601.md) — possibly related: both name Page 118 "General Ledger Setup"

## Context

- Features: shortcut dimensions, dimension lookup, hidden fields

Source: That NAV Guy, community blog. Summary, key points and quotes are derived (CONTENT-NOTICE.md); read the original for the full text.
