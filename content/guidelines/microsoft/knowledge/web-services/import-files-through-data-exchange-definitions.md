---
id: guideline/microsoft/knowledge/web-services/import-files-through-data-exchange-definitions
type: guideline
title: Import external files through a data exchange definition, and map into a temporary record
summary: "Business Central has a configurable file import framework. A data exchange definition (table 1222 Data Exch. Def, type Generic Import) describes the file: file type, column separator, encoding and header lines. Data Exch. Line Def (1227) and Data Exch. Column Def (1223) describe lines and columns."
tier: official
language: en
tags:
  - data-exchange-definition
  - data-exch-def
  - data-exch-field-mapping
  - process-data-exch
  - processalllinescolumnmapping
  - generic-import
  - csv-import
  - file-import
  - mapping-codeunit
  - transformation-rule
system: development
review:
  state: derived
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-11T00:15:48.880Z"
  pipeline: 0.2.0
  prompts: {}
  input_hash: 8c3327066074375bf4b764f48e0e963cba022186
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/web-services/import-files-through-data-exchange-definitions.md
    title: "microsoft/BCQuality: Import external files through a data exchange definition, and map into a temporary record"
    date: "2026-12-08"
    commit: f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/methods-auto/recordid/recordid-tableno-method
  objects: []
  features: []
  topics: []
  localizations: []
  videos: []
  posts: []
  guidelines: []
  changes:
    - change/bcquality/298
  related:
    - to: object/table/1222
      title: table 1222 "Data Exch. Def"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/1227
      title: table 1227 "Data Exch. Line Def"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/1223
      title: table 1223 "Data Exch. Column Def"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/1224
      title: table 1224 "Data Exch. Mapping"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/1225
      title: table 1225 "Data Exch. Field Mapping"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/1220
      title: table 1220 "Data Exch."
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/xmlport/1220
      title: xmlport 1220 "Data Exch. Import - CSV"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/1221
      title: table 1221 "Data Exch. Field"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/1201
      title: codeunit 1201 "Process Data Exch."
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/xmlport/1225
      title: xmlport 1225 "Imp / Exp Data Exch Def & Map"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/1248
      title: codeunit 1248 "Process Bank Acc. Rec Lines"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/274
      title: table 274 "Bank Acc. Reconciliation Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/web-services/import-files-through-data-exchange-definitions.md
layer: microsoft
kind: rule
domain: web-services
bc_version:
  - all
technologies:
  - al
countries:
  - w1
application_area:
  - all
examples: 2
identifiers:
  - ImportToDataExch
  - ProcessColumnMapping
  - BigInteger
  - RecRef
  - OnInsert
  - TableNo
  - ProcessAllLinesColumnMapping
---

# Import external files through a data exchange definition, and map into a temporary record

> Business Central has a configurable file import framework. A data exchange definition (table 1222 Data Exch. Def, type Generic Import) describes the file: file type, column separator, encoding and header lines. Data Exch. Line Def (1227) and Data Exch. Column Def (1223) describe lines and columns.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/web-services/import-files-through-data-exchange-definitions.md) · microsoft layer · web-services · BC all · tier official · derived

## Description

Business Central has a configurable file import framework. A data exchange definition (table 1222 `Data Exch. Def`, type `Generic Import`) describes the file: file type, column separator, encoding and header lines. `Data Exch. Line Def` (1227) and `Data Exch. Column Def` (1223) describe lines and columns. `Data Exch. Mapping` (1224) names the target table and its pre-mapping, mapping and post-mapping codeunits. `Data Exch. Field Mapping` (1225) maps each column to a field, with `Optional`, `Transformation Rule`, `Multiplier` and `Priority`.

`Data Exch.` (1220) holds one file. `ImportToDataExch` runs the definition's `Reading/Writing Codeunit`, or its `Reading/Writing XMLport` such as 1220 `Data Exch. Import - CSV`, and stores every value in `Data Exch. Field` (1221). Codeunit 1201 `Process Data Exch.` then writes the target records with `ProcessAllLinesColumnMapping(DataExch, RecRef)`. Users can adapt the definition to a new file layout without code, and transformation rules handle dates, substrings and lookups.

`ProcessColumnMapping` has rules a target table must fit:

- The last field of the primary key must be `Integer` or `BigInteger`. It is set to the file line number times 10000, plus the last existing value. The other key fields come from the template `RecRef`.
- Each mapped value is assigned and then validated with `FieldRef.Validate()`. Order follows `Priority`, highest first, when any mapping has a priority. Otherwise it follows column number.
- A mapping that is not `Optional` raises an error naming the line and column when the value is missing.
- The record is written with `RecRef.Insert()`, without the `OnInsert` trigger.

## Best Practice

Ship a data exchange definition for the format, for example as an XML file imported with XMLport 1225 `Imp / Exp Data Exch Def & Map` in a setup step. Write a mapping codeunit with `TableNo` set to the target table and call `ProcessAllLinesColumnMapping`. Map into a temporary template record, then insert the real records in your own code with `Insert(true)` and any checks. Base App does this in `Process Bank Acc. Rec Lines`: it maps into a temporary `Bank Acc. Reconciliation Line` and inserts the lines afterwards.

Give a mapped field that depends on another a lower `Priority` so it validates after it. Set `File Encoding` on the definition explicitly; see [XMLport text encoding defaults to MS-DOS](../xmlport/xmlport-text-encoding-defaults-to-msdos.md).

See sample: [`import-files-through-data-exchange-definitions.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/web-services/import-files-through-data-exchange-definitions.good.al).

## Anti Pattern

A bespoke parser that reads the file with `InStream.ReadText`, splits each line on a hard-coded separator, and `Evaluate`s columns by position. Any change in column order, separator, date format or encoding needs a new release. A second trap is mapping straight into the real table with `Process Data Exch.` and expecting `OnInsert` to run: number series, defaults and checks in `OnInsert` are skipped.

See sample: [`import-files-through-data-exchange-definitions.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/web-services/import-files-through-data-exchange-definitions.bad.al).

## References

- [Process Data Exch.: ProcessColumnMapping, SetField, GetLastIntegerKeyField](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/System/DataExchange/ProcessDataExch.Codeunit.al).
- [Data Exch.: ImportToDataExch](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/System/DataExchange/DataExch.Table.al) and [Data Exch. Field Mapping: keys and Priority](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/System/DataExchange/DataExchFieldMapping.Table.al).
- [Process Bank Acc. Rec Lines: map into a temporary record, then insert](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Bank/Reconciliation/ProcessBankAccRecLines.Codeunit.al).

## Examples

- [Good: import-files-through-data-exchange-definitions.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/web-services/import-files-through-data-exchange-definitions.good.al)
- [Bad: import-files-through-data-exchange-definitions.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/web-services/import-files-through-data-exchange-definitions.bad.al)

## Names

- [RecordId.TableNo() Method](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/methods-auto/recordid/recordid-tableno-method) (names TableNo)
- [table 1222 "Data Exch. Def"](../../../../objects/table/1222.md) (possibly related: a code span names it)
- [table 1227 "Data Exch. Line Def"](../../../../objects/table/1227.md) (possibly related: a code span names it)
- [table 1223 "Data Exch. Column Def"](../../../../objects/table/1223.md) (possibly related: a code span names it)
- [table 1224 "Data Exch. Mapping"](../../../../objects/table/1224.md) (possibly related: a code span names it)
- [table 1225 "Data Exch. Field Mapping"](../../../../objects/table/1225.md) (possibly related: a code span names it)
- [table 1220 "Data Exch."](../../../../objects/table/1220.md) (possibly related: a code span names it)
- [xmlport 1220 "Data Exch. Import - CSV"](../../../../objects/xmlport/1220.md) (possibly related: a code span names it)
- [table 1221 "Data Exch. Field"](../../../../objects/table/1221.md) (possibly related: a code span names it)
- [codeunit 1201 "Process Data Exch."](../../../../objects/codeunit/1201.md) (possibly related: a code span names it)
- [xmlport 1225 "Imp / Exp Data Exch Def & Map"](../../../../objects/xmlport/1225.md) (possibly related: a code span names it)
- [codeunit 1248 "Process Bank Acc. Rec Lines"](../../../../objects/codeunit/1248.md) (possibly related: a code span names it)
- [table 274 "Bank Acc. Reconciliation Line"](../../../../objects/table/274.md) (possibly related: a code span names it)

## Changed by

- [#298 Add AL guidance for data imports and document integrations](../../../../changes/bcquality/298.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
