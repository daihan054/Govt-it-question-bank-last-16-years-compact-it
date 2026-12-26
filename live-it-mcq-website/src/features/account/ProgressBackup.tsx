import { useRef } from 'react';
import { Platform } from 'react-native';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Row } from '@/components/Row';
import { Heading, Muted } from '@/components/Txt';
import { cleanProgress, importDeletes } from '@/state/clean';
import { MSG } from '@/state/messages';
import { downloadProgress, progressStore, useProgress } from '@/state/store';

export async function importProgressFile(file: Blob): Promise<void> {
  const text = await file.text();
  let incoming = null;
  try {
    incoming = cleanProgress(JSON.parse(text));
  } catch (e) {
    incoming = null;
  }
  const n = importDeletes(progressStore.getState(), incoming);
  if (n && !window.confirm(MSG.importDeletes(n))) return;
  const outcome = await progressStore.getState().importProgress(text);
  if (outcome === 'ok') window.alert(MSG.importOk);
  else if (outcome === 'bad-file') window.alert(MSG.importBadFile);
}

export function ProgressBackup() {
  const local = useProgress(s => s.mode) === 'local';
  const input = useRef<HTMLInputElement>(null);
  return (
    <Card testID="backup">
      <Heading level={2}>Progress ব্যাকআপ</Heading>
      <Muted>
        রেজাল্ট, practice, written grade, favourite আর সেটিংস একটা ফাইলে নামিয়ে রাখুন, বা অন্য জায়গা (local app / অন্য ব্রাউজার) থেকে আনা ফাইল যোগ করুন।
        {local ? '' : ' Google দিয়ে sign in করলে এগুলো নিজে থেকেই আপনার account-এ সেভ হয়।'}
      </Muted>
      <Row gap="gap-x-1 gap-y-0">
        <Button onPress={downloadProgress} testID="exp">Progress export</Button>
        <Button onPress={() => input.current?.click()} testID="imp-btn">Progress import</Button>
        {Platform.OS === 'web' && (
          <input ref={input} type="file" accept="application/json" hidden data-testid="imp"
            onChange={e => {
              const file = e.target.files?.[0];
              e.target.value = '';
              if (file) importProgressFile(file);
            }} />
        )}
      </Row>
    </Card>
  );
}
