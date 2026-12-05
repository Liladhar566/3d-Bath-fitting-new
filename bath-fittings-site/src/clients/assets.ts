export function clientAsset(path: string): string {
  const cleanPath = path.replace(/^\/+/, '')
  return `/clients/${__CLIENT_ID__}/${cleanPath}`
}
