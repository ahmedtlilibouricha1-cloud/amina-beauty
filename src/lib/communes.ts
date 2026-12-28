import { queryOptions, useQuery } from "@tanstack/react-query";
import { WILAYAS } from "./wilayas";
/** Tunisian delegations grouped by governorate. Suggestions do not restrict free typing. */
type DelegationFile = { wilayas: Record<string, [latin: string, arabic: string][]> };
const delegationsQuery = queryOptions({
  queryKey: ["delegations"] as const,
  queryFn: async (): Promise<DelegationFile> => {
    const res = await fetch("/data/communes.json");
    if (!res.ok) throw new Error(`communes.json: ${res.status}`);
    return (await res.json()) as DelegationFile;
  },
  staleTime: Infinity,
});
/** [latin, arabic] delegation names for the chosen Tunisian governorate. */
export function useCommunes(wilaya: string): [string, string][] {
  const code = WILAYAS.find((w) => w.fr === wilaya)?.code;
  const { data } = useQuery({ ...delegationsQuery, enabled: code !== undefined });
  return code !== undefined && data ? (data.wilayas[String(code)] ?? []) : [];
}
