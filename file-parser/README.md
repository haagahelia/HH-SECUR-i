# Offline data preparation

These Python scripts prepare country risk data and partner-organization data.
They are manual/offline utilities, not part of the running frontend or an
automated ingestion service. The frontend currently requests live data and risk
calculations from its separate backend; generated files here are not directly
imported by the active frontend.

The scripts use the Python standard library. Run them from this directory
because their input and output filenames are relative to the current working
directory. Extract the CSV files needed for a run from `risk_data_raw.zip`
before running it.

## Country data

### Backend-oriented export

`country-data-parser-backend.py` reads these inputs:

- `DATA_V-Dem-CY-Core-v16.csv` for country names, identifiers, year, and
  academic-freedom values;
- `DATA_WB.csv` for corruption, political stability, and Finnish names;
- `DATA_Travel-risk.csv` for security ratings;
- `DATA_GDPR.csv` for GDPR adequacy classifications;
- `DATA_HDR_HDI.csv` for development data;
- `DATA_sanctions.csv` for sanctions;
- `DATA_rule_of_law.csv` for rule-of-law scores.

It combines the data into `parsed_countries.json`, writes a `countryCodes.csv`
mapping, and generates `countries.ts`. Country records in the JSON/TypeScript
output use a flat backend-oriented shape (`code`, localized names, `dataYear`,
and one field per risk indicator). The script only emits the latest encountered
record for a country when its year is 2016 or later. Its source-order
assumption and matching rules are implemented in the script; inspect source
data and generated output before using the results.

To reformat an existing `parsed_countries.json` file as a TypeScript export,
run `country-data-parser-ts.py` afterward. It writes `countries.ts` with an
`export const countries` declaration. This is a separate conversion step; it
does not perform country-data parsing.

### Legacy export

`country-data-parser.py` is an earlier parser that generates a nested
`{ id, name, dataYear, risk }` JSON shape. It assigns a placeholder security
rating and is retained for legacy use. Do not treat its placeholder score or
output format as the current backend format.

## Organization data

`whed_partnership_organizations-scraper.py` fetches institution pages from the
World Higher Education Database and writes
`DATA_WHED-partnership-organizations.csv`. It requires network access and the
site's HTML structure to remain compatible with the parser.

After generating `countryCodes.csv` with
`country-data-parser-backend.py`, run `organization-data-parser.py` with
`DATA_WHED-partnership-organizations.csv` present. It maps organizations to
country codes and writes `organizations.ts` and `missingCountries.csv`.
Unmapped country names are reported for manual mapping; review the mapping
before consuming the output. The script currently uses the same source name
for both Finnish and English organization names.

## Source data

The raw input archive contains data from sources such as:

- [V-Dem Country-Year Dataset](https://v-dem.net/data/the-v-dem-dataset/)
  (academic freedom);
- [World Bank indicators](https://data360.worldbank.org/) (corruption and
  political stability);
- [UNDP Human Development Index](https://hdr.undp.org/data-center/human-development-index#/indicies/HDI);
- [EU Sanctions Map](https://www.sanctionsmap.eu/);
- [World Justice Project Rule of Law Index](https://worldjusticeproject.org/rule-of-law-index/global/2024/table);
- [Finnish Ministry for Foreign Affairs travel notices](https://um.fi/matkustustiedotteet-a-o)
  (security input);
- [World Higher Education Database](https://whed.net/results_institutions.php)
  (partner organizations).

Data availability, source versions, and file formats can change. Preserve the
source files used for a generated dataset and verify the resulting records
before publishing or importing them.
