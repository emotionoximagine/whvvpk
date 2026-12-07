// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
// Modified by Guilherme Vasques Ltda for Mexerica. See NOTICE.
export type ChangedFileStatus = 'added' | 'modified' | 'deleted' | 'renamed'
export type ChangedFileView = {
  path: string
  previousPath?: string
  status: ChangedFileStatus
  additions: number
  deletions: number
  patch?: string
  omitted?: 'binary' | 'tooLarge' | 'generated' | 'special'
}
export type TaskChanges =
  | {
      state: 'ready'
      base: string
      files: ChangedFileView[]
      omittedFiles: number
      truncated: boolean
    }
  | { state: 'unavailable'; reason: 'missing' | 'no-base' | 'busy' }
