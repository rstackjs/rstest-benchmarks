export function formatCpu(host) {
  const parallelism = host.availableParallelism ?? host.parallelism
  return `${host.cpu}; logical CPUs: ${host.logicalCpuCount ?? 'not recorded'}; available parallelism: ${parallelism ?? 'not recorded'}`
}

export const compileCacheKeys = [
  'NODE_COMPILE_CACHE',
  'NODE_COMPILE_CACHE_READONLY',
  'NODE_COMPILE_CACHE_PORTABLE',
  'NODE_DISABLE_COMPILE_CACHE',
]

export function compileCacheNote(enabled) {
  return enabled
    ? 'Each framework controls its own Node compile cache.'
    : 'Node compile cache is disabled.'
}
