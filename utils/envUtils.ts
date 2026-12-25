export function getRequiredEnv(variableName: string): string {
  const value = process.env[variableName];

  if (!value) {
    throw new Error(
      `Environment variable ${variableName} is missing. Please check your .env file.`
    );
  }

  return value;
}