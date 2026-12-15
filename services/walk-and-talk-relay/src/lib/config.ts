/** Settings come from app settings; secrets are Key Vault references (see README). */
export function setting(name: string): string {
  const value = process.env[name]
  if (!value) throw new Error(`Missing app setting ${name}`)
  return value
}

export const optionalSetting = (name: string): string | undefined => process.env[name] || undefined
