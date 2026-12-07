import type {ReactNode} from 'react';
import clsx from 'clsx';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';

type Lab = {
  name: string;
  location: string;
  url: string;
};

const LabList: Lab[] = [
  {
    name: 'FABLAB Hamamatsu',
    location: '静岡県浜松市',
    url: 'https://www.take-space.com/',
  },
  {
    name: 'FabLab Nagoya',
    location: '愛知県名古屋市中村区',
    url: 'https://fablab-nagoya.org/',
  },
];

function Header() {
  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className={styles.heroTitle}>
          Fab Tokai コミュニティ
        </Heading>
        <p className={styles.heroSubtitle}>
          東海地方のFab LabによるFab Academyのためのグループ
        </p>
      </div>
    </header>
  );
}

function AboutSection() {
  return (
    <section className={styles.section}>
      <div className="container">
        <Heading as="h2" className={styles.sectionTitle}>Fab Tokai コミュニティとは</Heading>
        <div className={styles.content}>
          <p>
            Fab Tokai コミュニティは、MITのニール・ガーシェンフェルド教授による(ほぼ)あらゆるものをつくるためのオンライン講義、
            Fab Academyを開講しているファブラボ浜松と名古屋によるコミュニティです。
          </p>
          <p>
            メンバーを募集するコミュニティではありません。
            Fab Academyの受講については、下記のFab Academyの案内をご覧ください。
          </p>
        </div>
      </div>
    </section>
  );
}

function LabsSection() {
  return (
    <section className={clsx(styles.section, styles.sectionAlt)}>
      <div className="container">
        <Heading as="h2" className={styles.sectionTitle}>参加ラボ</Heading>
        <div className={styles.labs}>
          {LabList.map((lab) => (
            <a
              key={lab.name}
              href={lab.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.labCard}>
              <Heading as="h3">{lab.name}</Heading>
              <p>{lab.location}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function FabAcademySection() {
  const bannerSrc = useBaseUrl('/img/fab_academy_banner.png');
  return (
    <section className={styles.section}>
      <div className="container">
        <Heading as="h2" className={styles.sectionTitle}>Fab Academy</Heading>
        <div className={styles.content}>
          <p>
            Fab Academyの講義は、毎週水曜日にオンラインで行われます。
            前半の90分は、受講生が前の週の課題を英語で発表します。
            後半の90分は、その週の講義です。
          </p>
          <p>
            課題は、それぞれのファブラボでレーザー加工機や3Dプリンタなどのデジタル工作機械を使って制作します。
            受講の申し込みはFab AcademyのWebサイトから行います。
          </p>
        </div>
        <div className={styles.banner}>
          <a href="https://fabacademy.org/" target="_blank" rel="noopener noreferrer">
            <img src={bannerSrc} alt="Fab Academy" className={styles.bannerImg} width={800} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default function Tokai(): ReactNode {
  return (
    <Layout
      title="Fab Tokai コミュニティ"
      description="Fab Tokai コミュニティは、東海地方のFab Lab（FABLAB HamamatsuとFabLab Nagoya）によるFab Academyのためのグループです。">
      <Header />
      <main>
        <AboutSection />
        <LabsSection />
        <FabAcademySection />
      </main>
    </Layout>
  );
}
