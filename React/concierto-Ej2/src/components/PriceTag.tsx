type PriceTagProps = {
  amount: number;
};

export function PriceTag({ amount }: PriceTagProps) {
  return <span>{amount.toFixed(2)}€</span>;
}
