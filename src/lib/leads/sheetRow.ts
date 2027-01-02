// Build a row using the real tracker header, not hard-coded column offsets.
// Blank/team-managed columns are intentionally left empty for their own workflows.
export function mapLeadSheetRow(headers: readonly string[], values: Readonly<Record<string, string>>): string[] {
  const normalized = headers.map((header) => header.trim());
  for (const name of [...Object.keys(values), "Alert sent"]) {
    if (normalized.filter((header) => header === name).length !== 1) {
      throw new Error(`Missing or duplicate lead sheet header: ${name}`);
    }
  }
  return normalized.map((header) => Object.prototype.hasOwnProperty.call(values, header) ? values[header] : "");
}
