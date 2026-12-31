// Helper delay, untuk memberikan delay demo seakan-akan web sedang melakukan proses HTTP
export const SIMULATED_DELAY_MS = 500;

export async function delay(ms: number = SIMULATED_DELAY_MS): Promise<void> {
  if (ms <= 0) return;

  await new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });
}
