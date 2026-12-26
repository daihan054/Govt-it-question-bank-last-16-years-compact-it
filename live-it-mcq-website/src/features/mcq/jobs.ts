import { useMemo } from 'react';
import { useJobs } from '@/data/queries';
import { examDateKey } from '@/lib/exam';
import { useIdMaps, useSource, visibleIn } from './data';

export type JobRow = { name: string; ids: string[]; w: string[]; aka?: string[]; added?: number };

/* app.js examList(): every exam name with its visible MCQs and its written questions, newest first */
export function useJobList(): JobRow[] | null {
  const jobs = useJobs().data;
  const maps = useIdMaps();
  const src = useSource();
  return useMemo(() => {
    if (!jobs || !maps) return null;
    const vis = visibleIn(maps.mcq, src);
    return jobs
      .map(j => ({ name: j.name, aka: j.aka, added: j.added, ids: j.ids.filter(id => vis(maps.mcq.get(id))), w: (j.w ?? []).filter(id => maps.written.has(id)) }))
      .filter(j => j.ids.length || j.w.length)
      .sort((a, b) => examDateKey(b.name).localeCompare(examDateKey(a.name)) || a.name.localeCompare(b.name));
  }, [jobs, maps, src]);
}
