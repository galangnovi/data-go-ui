type ProviderName =
  | "telkomsel"
  | "indosat"
  | "xl"
  | "axis"
  | "tri"
  | "smartfren";

const providers: Record<ProviderName, string[]> = {
  telkomsel: ["0811", "0812", "0813", "0821", "0822", "0823", "0851", "0852", "0853"],
  indosat: ["0814", "0815", "0816", "0855", "0856", "0857", "0858"],
  xl: ["0817", "0818", "0819", "0859", "0877", "0878"],
  axis: ["0831", "0832", "0833", "0838"],
  tri: ["0895", "0896", "0897", "0898", "0899"],
  smartfren: ["0881", "0882", "0883", "0884", "0885", "0886", "0887", "0888"]
};

export function getProvider(phone: string): ProviderName | "unknown" {
  const prefix = phone.substring(0, 4);

  const providerNames = Object.keys(providers) as ProviderName[];

  for (const name of providerNames) {
    if (providers[name].includes(prefix)) {
      return name;
    }
  }

  return "unknown";
}
