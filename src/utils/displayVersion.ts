export const PRODUCT_NAME = 'Claude Customized'

export function getDisplayVersion(version: string = MACRO.VERSION): string {
  return process.env.USER_TYPE === 'ant' ? `${version} (ant)` : version
}

export function getDisplayVersionWithBuildTime(
  version: string = MACRO.VERSION,
  buildTime: string | null = MACRO.BUILD_TIME,
): string {
  const displayVersion = getDisplayVersion(version)
  return buildTime ? `${displayVersion} (built ${buildTime})` : displayVersion
}
