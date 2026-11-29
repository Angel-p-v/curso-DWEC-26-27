export interface Day {
  readonly id: number;
  name: "Lun" | "Mar" | "Mier" | "Jue" | "Vie" | "Sab" | "Dom";
  max: number;
  min: number;
  rain: boolean;
}
