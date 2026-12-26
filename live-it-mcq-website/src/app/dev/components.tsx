import { useState } from 'react';
import { View } from 'react-native';
import { Band } from '@/components/Band';
import { BottomBar, Timer } from '@/components/BottomBar';
import { Button, TextLink } from '@/components/Button';
import { Card, ScopeHistory } from '@/components/Card';
import { CourseItem } from '@/components/CourseItem';
import { Details } from '@/components/Details';
import { Grid } from '@/components/Grid';
import { Image } from '@/components/Image';
import { Check, Input, TextArea } from '@/components/Input';
import { Markdown } from '@/components/Markdown';
import { Modal } from '@/components/Modal';
import { Page } from '@/components/Page';
import { Chip, Pill } from '@/components/Pill';
import { ProgressBar } from '@/components/ProgressBar';
import { AnswerBlock, LETTERS, QuestionCard } from '@/components/QuestionCard';
import { ExamBar, QuestionNav } from '@/components/QuestionNav';
import { Row } from '@/components/Row';
import { SettingsDrawer } from '@/components/SettingsDrawer';
import { Skeleton, SkeletonCard, SkeletonText, SkeletonTiles } from '@/components/Skeleton';
import { Star } from '@/components/Star';
import { StatTiles } from '@/components/StatTiles';
import { Table, Td, Tr } from '@/components/Table';
import { Tile } from '@/components/Tile';
import { B, Heading, Muted, Txt } from '@/components/Txt';

const IMG = 'repo/hand-note/images/modulation-am.png';
const SIZES: Record<string, [number, number]> = { [IMG]: [1007, 558] };

const MD_SAMPLE = `**Amplitude Modulation (AM)**-এ carrier-এর amplitude পরিবর্তিত হয়। সূত্র: $s(t) = A_c[1 + \\mu \\cos(\\omega_m t)]\\cos(\\omega_c t)$

$$P_t = P_c\\left(1 + \\frac{\\mu^2}{2}\\right)$$

| Modulation | কী বদলায় | উদাহরণ |
|---|---|---|
| AM | Amplitude | MW রেডিও |
| FM | Frequency | FM রেডিও |

\`\`\`c
int main() {
    printf("%d", 5 / 2);
    return 0;
}
\`\`\`

- inline \`code\` এবং [উইকিপিডিয়া](https://en.wikipedia.org/wiki/Amplitude_modulation)
- \`<b>\` ট্যাগ লেখা থাকলে দেখাবে: <b>bold</b>

![AM waveform](${IMG})`;

const Q = {
  q: 'নিচের কোনটি একটি **non-linear** data structure?',
  options: ['Array', 'Linked List', 'Tree', 'Stack'],
  answer: 2,
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View className="mb-6">
      <Heading level={2} className="mb-2">{title}</Heading>
      {children}
    </View>
  );
}

export default function ComponentGallery() {
  const [drawer, setDrawer] = useState(false);
  const [modal, setModal] = useState(false);
  const [sheetImg, setSheetImg] = useState(false);
  const [sel, setSel] = useState<number | null>(1);
  const [practice, setPractice] = useState<number | null>(null);
  const [star, setStar] = useState(true);
  const [bar, setBar] = useState(false);
  const [answered, setAnswered] = useState<Set<number>>(new Set([0, 2, 5, 7]));
  const [check, setCheck] = useState(true);
  const [radio, setRadio] = useState('both');
  const [meter, setMeter] = useState(0.62);

  return (
    <Page>
      <Section title="Heading, Muted">
        <Heading testID="cmp-h1">আজকের কাজ</Heading>
        <Muted testID="cmp-mut">পরীক্ষা দিয়েছেন ২ টি · practice ১৫ টি · MCQ revision ৪ টি · written revision ১ টি · পরীক্ষার বাকি <B>৩০</B> দিন</Muted>
        <Heading level={2} testID="cmp-h2">Topic অনুযায়ী (দুর্বলটা আগে)</Heading>
        <TextLink href="/">হোমে ফিরে যান</TextLink>
      </Section>

      <Band>Exam Section</Band>
      <Grid testID="cmp-grid">
        <Tile testID="cmp-tile" title="আজকের IT Model Test" note="৫০ প্রশ্ন · ৪০ মিনিট" onPress={() => {}} />
        <Tile testID="cmp-tile-done" title="Data Structure" note="৩১২ টি প্রশ্ন" done onPress={() => {}} />
        <Tile title="Full Model Test (BB AD)" note="১০০ প্রশ্ন · ১০০ মিনিট" href="/" />
        <Tile title="Exam History (রেজাল্ট ও অগ্রগতি)" note="১২ টি পরীক্ষা" onPress={() => {}} />
      </Grid>

      <View className="h-6" />
      <Card testID="cmp-card">
        <Row between>
          <View>
            <Heading>আজকের কাজ</Heading>
            <Muted>পরীক্ষা দিয়েছেন ০ টি · practice ০ টি</Muted>
          </View>
          <Button variant="primary" href="/" testID="cmp-btn-primary">আজ (দিন ৩): Class 4 · Database</Button>
        </Row>
      </Card>
      <ScopeHistory count={3} cover={{ total: 93, done: 47, left: 46, wrong: 6 }} onLeft={() => {}} onDelete={() => {}} />
      <ScopeHistory count={2} cover={{ total: 93, done: 93, left: 0 }} onDelete={() => {}} />

      <Section title="Button">
        <Row>
          <Button testID="cmp-btn" onPress={() => {}}>← আগের</Button>
          <Button variant="primary" onPress={() => {}}>Submit</Button>
          <Button variant="danger" testID="cmp-btn-danger" onPress={() => {}}>মুছুন</Button>
          <Button variant="expl" testID="cmp-btn-expl" onPress={() => {}}>📖 ব্যাখ্যা দেখুন</Button>
          <Button variant="ok" onPress={() => {}}>✓ দেখা হয়েছে</Button>
          <Button size="sm" onPress={() => {}}>মুছুন</Button>
          <Button size="xs" onPress={() => {}}>সব বাছুন</Button>
          <Button disabled>পরের →</Button>
        </Row>
      </Section>

      <Section title="Pill, Chip, Star">
        <Row>
          <Pill testID="cmp-pill">Data Structure</Pill>
          <Pill tone="warn" testID="cmp-pill-warn">⚠ দুই জায়গায় দুই রকম উত্তর, যাচাই করুন</Pill>
          <Pill tone="ok" testID="cmp-pill-ok">আপনি: 3× দেখেছেন · সঠিক 2× · শেষ: ✓</Pill>
          <Star on={star} onPress={() => setStar(!star)} />
          <Star />
        </Row>
        <View className="mt-2 flex-row flex-wrap">
          <Chip count={12} testID="cmp-chip">Normalization</Chip>
          <Chip count={4} written>Written subtopic</Chip>
        </View>
      </Section>

      <Section title="Table, ProgressBar">
        <Card>
          <Table testID="cmp-table">
            <Tr><Td head>বিষয়</Td><Td head>সঠিক</Td><Td head>অগ্রগতি</Td><Td head del>{' '}</Td></Tr>
            <Tr><Td testID="cmp-td">Database</Td><Td>6/8</Td><Td><ProgressBar value={0.75} testID="cmp-meter" /></Td><Td del><Button size="sm" variant="danger" testID="cmp-btn-del">মুছুন</Button></Td></Tr>
            <Tr today><Td>Operating System</Td><Td>2/6</Td><Td><ProgressBar value={0.33} /></Td><Td del muted>আজ</Td></Tr>
            <Tr><Td>Computer Networks</Td><Td>7/7</Td><Td><ProgressBar value={1} /></Td><Td del>{' '}</Td></Tr>
          </Table>
          <View className="mt-3"><ProgressBar value={meter} /></View>
          <Row className="mt-2"><Button size="sm" onPress={() => setMeter(Math.random())}>Animate</Button></Row>
        </Card>
        <StatTiles items={[
          { value: '42/50', label: 'নম্বর' }, { value: 44, label: 'সঠিক' }, { value: 2, label: 'ভুল' },
          { value: 4, label: 'বাদ' }, { value: '31:20', label: 'সময়' },
        ]} />
      </Section>

      <Section title="QuestionCard">
        <QuestionCard testID="cmp-q" n={1} question={Q.q} options={Q.options} topicLabel="Data Structure"
          starred={star} onToggleStar={() => setStar(!star)}
          selected={sel} onSelect={i => setSel(sel === i ? null : i)} />
        <QuestionCard n={2} question={Q.q} options={Q.options} topicLabel="Data Structure" conflict
          reveal={practice !== null} answer={Q.answer} chosen={practice} locked={practice !== null}
          onSelect={i => setPractice(i)} onToggleStar={() => {}}
          after={practice !== null ? (
            <AnswerBlock letter={LETTERS[Q.answer]} text={Q.options[Q.answer]} onExplain={() => setModal(true)}>
              <Pill tone="ok">আপনি: 1× দেখেছেন · সঠিক 1× · শেষ: ✓</Pill>
              <Pill>BB AD 2023</Pill>
            </AnswerBlock>
          ) : undefined}>
          {practice !== null && <Row className="mt-2"><Button size="sm" onPress={() => setPractice(null)}>আবার</Button></Row>}
        </QuestionCard>
        <QuestionCard testID="cmp-qv" n={3} question="$\\log_2 1024$ এর মান কত?" options={['8', '10', '12', '$2^{10}$']} topicLabel="গণিত ও IQ"
          reveal answer={1} chosen={0}
          after={<AnswerBlock letter={LETTERS[1]} text="10" onExplain={() => setModal(true)}><Pill>BPSC 2022</Pill></AnswerBlock>} />
      </Section>

      <Section title="ExamBar, QuestionNav, BottomBar">
        <ExamBar>
          <Row>
            <Button variant="primary">সব</Button><Button>উত্তর দেওয়া</Button><Button>বাকি</Button>
          </Row>
          <QuestionNav count={60} done={i => answered.has(i)}
            onJump={i => setAnswered(s => { const n = new Set(s); if (n.has(i)) n.delete(i); else n.add(i); return n; })} />
        </ExamBar>
        <Row className="mt-2"><Button onPress={() => setBar(!bar)} testID="toggle-bar">{bar ? 'Bar লুকান' : 'Bar দেখান'}</Button></Row>
      </Section>

      <Section title="Markdown">
        <Card testID="cmp-md-card"><Markdown text={MD_SAMPLE} imageSizes={SIZES} /></Card>
        <Image src={IMG} size={[1007, 558]} alt="AM" onPress={() => setSheetImg(true)} />
      </Section>

      <Section title="Details, Input, Check, CourseItem">
        <Details boxed summary={<><Txt b>Database</Txt><Muted>১২০ টি</Muted><Button size="xs" className="ml-auto">সব বাছুন</Button></>}>
          <Muted>Normalization · SQL · Transaction</Muted>
        </Details>
        <Details summary="মডেল উত্তর" defaultOpen>
          <View className="mt-2.5 rounded-r-lg border-l-[3px] border-blue bg-soft px-3 py-2.5">
            <Markdown variant="expl" text={'**Deadlock**-এর চারটি শর্ত: mutual exclusion, hold and wait, no preemption, circular wait.\n\n```\nwait(S); signal(S);\n```'} />
          </View>
        </Details>
        <Row className="mt-3">
          <Txt>প্রশ্ন</Txt><Input number defaultValue="25" testID="cmp-input" />
          <Input placeholder="যেমন: Bangladesh Bank, BPSC, 2025" className="flex-1" />
        </Row>
        <View className="mt-2"><TextArea placeholder="আপনার উত্তর বা মূল পয়েন্ট (না লিখলেও চলবে)" /></View>
        <View className="mt-2 gap-1">
          <Check checked={check} onChange={setCheck} label="Database (120)" />
          <Check type="radio" checked={radio === 'previous'} onChange={() => setRadio('previous')} label="শুধু বিগত বছরের প্রশ্ন" />
          <Check type="radio" checked={radio === 'both'} onChange={() => setRadio('both')} label="বিগত বছর + practice উভয়ই" />
        </View>
        <View className="mt-3 overflow-hidden rounded-xl border border-line bg-card">
          <CourseItem title="Class 1 · Computer Fundamentals" note="42:10" done />
          <CourseItem title="Class 2 · Number System" note="38:05" on testID="cmp-citem-on" />
          <CourseItem title="Class 3 · Logic Gate" note="51:00" />
        </View>
      </Section>

      <Section title="Skeleton">
        <SkeletonText lines={2} />
        <View className="h-3" />
        <SkeletonTiles count={3} />
        <View className="h-3" />
        <SkeletonCard />
        <Skeleton width={120} height={20} />
      </Section>

      <Section title="Modal, SettingsDrawer">
        <Row>
          <Button testID="open-modal" onPress={() => setModal(true)}>ব্যাখ্যা Modal</Button>
          <Button testID="open-image" onPress={() => setSheetImg(true)}>Image lightbox</Button>
          <Button testID="open-drawer" onPress={() => setDrawer(true)}>সেটিংস drawer</Button>
        </Row>
      </Section>

      <Modal visible={modal} onClose={() => setModal(false)} title="ব্যাখ্যা">
        <Markdown text={MD_SAMPLE} imageSizes={SIZES} />
      </Modal>
      <Modal visible={sheetImg} variant="image" onClose={() => setSheetImg(false)}>
        <Image src={IMG} size={[1007, 558]} maxWidth="94%" />
      </Modal>
      <SettingsDrawer visible={drawer} onClose={() => setDrawer(false)}>
        <Card>
          <Row className="mb-2"><Txt>সঠিক উত্তরে</Txt><Input number defaultValue="1" /></Row>
          <Row className="mb-2"><Txt>ভুল উত্তরে কাটা</Txt><Input number defaultValue="0.25" /></Row>
          <Row className="mb-2"><Txt>Target (%)</Txt><Input number defaultValue="50" /></Row>
          <Row><Txt>প্রতি প্রশ্নে সময় (সেকেন্ড)</Txt><Input number defaultValue="36" /></Row>
          <Muted className="mb-2">পুরো সাইটে সময় = প্রশ্ন সংখ্যা × এই সেকেন্ড। যেমন ১০০ প্রশ্ন × ৩৬s = ৬০ মিনিট। সেভ করলে পেজ রিফ্রেশ হয়ে সব জায়গায় লাগবে।</Muted>
          <Txt><B>প্রশ্নের উৎস</B> <Muted>(পুরো ওয়েবসাইটে যা দেখাবে ও যা দিয়ে পরীক্ষা হবে)</Muted></Txt>
          <View className="my-2 gap-1">
            <Check type="radio" checked={radio === 'previous'} onChange={() => setRadio('previous')} label="শুধু বিগত বছরের প্রশ্ন" />
            <Check type="radio" checked={radio === 'practice'} onChange={() => setRadio('practice')} label="শুধু practice প্রশ্ন" />
            <Check type="radio" checked={radio === 'both'} onChange={() => setRadio('both')} label="বিগত বছর + practice উভয়ই" />
          </View>
          <Button variant="primary" className="mt-2.5">সেভ</Button>
        </Card>
        <Card>
          <Heading level={2}>Progress ব্যাকআপ</Heading>
          <Muted className="mb-2">রেজাল্ট, practice, written grade, favourite আর সেটিংস একটা ফাইলে নামিয়ে রাখুন, বা অন্য জায়গা (local app / অন্য ব্রাউজার) থেকে আনা ফাইল যোগ করুন।</Muted>
          <Row><Button>Progress export</Button><Button>Progress import</Button></Row>
        </Card>
      </SettingsDrawer>
      {bar && (
        <BottomBar>
          <Timer low>01:42</Timer><Txt>12 / 50</Txt>
          <Button variant="primary">Submit</Button><Button onPress={() => setBar(false)}>বাতিল</Button>
        </BottomBar>
      )}
    </Page>
  );
}
