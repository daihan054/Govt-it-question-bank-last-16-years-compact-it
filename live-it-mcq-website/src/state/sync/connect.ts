import { cleanProgress } from '../clean';
import { progressOnly, type Mode, type ProgressStoreApi } from '../progressStore';
import type { SyncProvider, SyncStatus } from './types';

export interface ConnectDeps {
  store: ProgressStoreApi;
  setStatus(patch: Partial<SyncStatus>): void;
  tryLocal: boolean;
  local(): SyncProvider;
  firebase(): SyncProvider;
  saveError(mode: Mode): (e: unknown) => void;
  logError?(what: string, e: unknown): void;
}

export async function connectSync(d: ConnectDeps): Promise<SyncProvider> {
  const log = d.logError || ((what, e) => console.error(what, e));
  if (d.tryLocal) {
    const local = d.local();
    try {
      const data = await local.load();
      d.store.configure({ mode: 'local', storage: null, cloud: null, remote: (change, full) => local.save(change, full), onSaveError: d.saveError('local') });
      d.store.getState().replaceAll(data);
      d.setStatus({ mode: 'local', ready: true, exams: data.exams || [] });
      return local;
    } catch (e) {}
  }
  d.store.configure({ mode: 'static', onSaveError: d.saveError('static'), hydrated: true });
  d.setStatus({ mode: 'static', ready: true });
  const cloud = d.firebase();
  d.store.configure({ cloud: full => void cloud.save(null, full) });
  cloud.onAuthChange(async account => {
    if (!account.signedIn) {
      d.setStatus({ account });
      return;
    }
    d.setStatus({ account: { ...account, syncing: true } });
    try {
      d.store.getState().mergeIn(cleanProgress(await cloud.load()));
      await cloud.flush(progressOnly(d.store.getState()));
      d.setStatus({ account: { ...account, syncing: false, ok: true } });
    } catch (e) {
      log('cloud load', e);
      d.setStatus({ account: { ...account, syncing: false, ok: false } });
    }
  });
  return cloud;
}
