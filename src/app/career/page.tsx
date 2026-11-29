import type { Metadata } from "next";
import Link from "next/link";
import { profileDescription, profileIntroduction, currentProject, babyPickSummary } from "@/lib/profile";

export const metadata: Metadata = {
  title: "Career",
  description: profileDescription,
};

const careers = [
  {
    company: "11번가",
    team: "FE개발팀",
    period: "2020.12 ~ 2026.08",
    role: "UI 개발자",
    summary: "모바일웹 상품상세(PDP)와 앱 WebView UI를 개발하고 운영했습니다. 기획, 디자인, 백엔드 담당자와 변경 범위를 조율했고, React 저장소로 스타일을 옮기는 작업에서는 기존 SCSS와 컴포넌트를 연결할 단위를 정했습니다.",
    achievements: [
      {
        title: "모바일웹 상품상세와 앱 WebView UI 개발 및 운영",
        action: "가격, 옵션, 리뷰, 배송, 프로모션 등 여러 영역이 맞물리는 상품상세 UI를 개발하고 운영했습니다. 신규 기능과 상품 유형별 변경이 미치는 범위를 기획, 디자인, 백엔드 담당자와 함께 확인했습니다.",
        impact: "iOS와 Android 기기, 브라우저별 렌더링 차이와 앱 WebView 이슈를 확인해 수정했습니다. 운영 문제가 발생했을 때는 서버 접근 권한을 받아 상태를 확인하고 배포 검증 환경도 함께 점검했습니다.",
        link: "/tech/pdp-ui",
      },
      {
        title: "상품상세 첫 화면 CLS 개선",
        action: "상품상세 첫 화면에서 이미지 영역의 높이가 0에서 시작해 화면이 밀리던 문제를 비율에 맞춰 공간을 미리 확보하는 방식으로 고치고 여러 상품 유형에 적용했습니다.",
        impact: "Lighthouse로 측정한 첫 화면 CLS가 0.48에서 0.03으로 줄었고 성능 점수는 5회 평균 기준 20점 이상 올랐습니다.",
        link: "/tech/pdp-cls",
      },
      {
        title: "상품상세 스타일의 React 저장소 이관",
        action: "AI 개발 흐름을 개선하려고 별도 저장소의 운영 SCSS를 React 저장소로 옮겼습니다. 기존 운영 블록 SCSS는 공통 SCSS를 제외하고 약 108개였습니다. React 컴포넌트와 나뉘는 단위가 달라 화면 블록별로 스타일을 묶는 방식을 정했습니다.",
        impact: "대상 스타일을 모두 옮기고 신규 UI 블록 약 18개에 맞춰 연결했습니다. 컴포넌트와 스타일을 한 저장소에서 참고할 수 있게 됐고, 해당 작업은 실제 상품상세 첫 화면(ATF) 개선에 반영됐습니다.",
        link: "/tech/react-pdp",
      },
      {
        title: "체험단 서비스 UI 개발",
        action: "11번가 체험단 서비스의 인트로, 상세, 신청, 마이페이지(프로필, 랭킹), 체험단 상품상세 등 주요 화면 UI를 구현했습니다. 초기에 SCSS 환경과 Storybook을 구성해 주요 화면과 컴포넌트 상태를 Storybook에서 확인할 수 있게 했습니다.",
        impact: "주요 화면을 만든 뒤에는 사전 공지 팝업을 추가하고 리뷰 작성 화면을 개선했습니다. QA와 운영 이슈에 대응했고 Android OS 16에서 텍스트가 잘리는 문제를 분석해 대응했습니다.",
        link: "/tech/sample-service",
      },
      {
        title: "Dart Sass 전환과 빌드 병렬화",
        action: "AI 보조 도구를 활용해 약 2,384개 SCSS 파일을 Dart Sass 문법으로 전환하고, 전후 CSS 산출물과 빌드 결과를 직접 확인했습니다.",
        impact: "향후 Sass 업데이트에 대응할 기반을 마련했습니다. 별도의 빌드 개선 작업에서는 직렬 실행을 병렬화해 약 24초였던 빌드 시간을 14초 내외로 줄였습니다.",
        link: "/tech/dart-sass",
      },
      {
        title: "반응형 웹 전환 검토와 기반 구축",
        action: "나의11번가를 시작으로 반응형 웹 전환을 검토해 로드맵을 세우고 부분 반응형 적용 방안을 설계했습니다. 기존 구조를 분석하고 CSS Media Query, JS Framework, Class 분기 방식을 비교했습니다.",
        impact: "px, em, rem 전환 함수를 설계하고 반응형 타이포그래피 가이드를 작성했습니다. 이미지 요청을 줄이려고 SVG Sprite 환경을 구성해 Gulp 빌드에 통합했고 gulp-file-include로 GNB, Footer 등 공통 요소를 모듈화했습니다.",
        link: "/tech/responsive",
      },
      {
        title: "빌드와 배포 환경 운영",
        action: "UI 개발과 함께 팀에서 사용하는 빌드와 배포 환경을 유지보수했습니다. 분리돼 있던 정적 리소스 빌드 환경을 통합하고 Node.js와 Docker 실행 환경을 업데이트했습니다.",
        impact: "코드 저장소 이관에 맞춰 배포 파이프라인을 구성하고 검증했습니다. 서버 교체 이후 산출물이 정상적으로 반영되는지 확인하고 서버 재시작 뒤 필요한 프로세스가 자동 실행되도록 설정했습니다.",
        link: "/tech/infra",
      },
    ],
  },
  {
    company: "스마일게이트 알피지",
    team: "웹팀",
    period: "2019.10 ~ 2020.12",
    role: "UI 개발자",
    summary: "로스트아크 공식 사이트와 이벤트 페이지를 개발하고 운영했습니다. 매주 정기 배포를 담당하며 짧은 주기의 변경을 서비스에 반영했습니다.",
    achievements: [
      {
        title: "로스트아크 이벤트 페이지 개발과 운영",
        action: "출석체크, 룰렛, 투표형 프로모션 페이지를 구현하고 게임 정보를 API로 연동했습니다.",
        impact: "매주 정기 배포를 담당하며 일정에 맞춰 콘텐츠를 반영하고 배포 결과를 확인했습니다.",
        link: null,
      },
      {
        title: "공식사이트 콘텐츠 업데이트",
        action: "정기 콘텐츠를 업데이트하고 CSS와 이미지 리소스를 배포했습니다.",
        impact: "이벤트와 공식 사이트의 변경 사항을 짧은 운영 주기에 맞춰 관리했습니다.",
        link: null,
      },
      {
        title: "크로스브라우저 이슈 대응",
        action: "iOS와 Android 모바일 환경에서 발생하는 렌더링 차이를 확인하고 수정했습니다.",
        impact: "여러 모바일 환경에서 같은 콘텐츠와 인터랙션이 제공되도록 점검했습니다.",
        link: null,
      },
    ],
  },
  {
    company: "하이브랩",
    team: "FE개발1팀",
    period: "2012.07 ~ 2019.06",
    role: "UI 개발자 → 팀장 (약 3년)",
    summary: "네이버, 블리자드, PUBG, 스마일게이트 등 여러 클라이언트의 UI 프로젝트를 수행했습니다. 약 3년간 팀장으로 업무 분배, 공수 산정, 품질 관리와 고객사 커뮤니케이션을 담당했습니다.",
    achievements: [
      {
        title: "네이버 웨일 브라우저 공식사이트 — i-award 최우수상",
        action: "UI 개발을 총괄하며 스크롤 기반 애니메이션과 기능별 전환 효과를 구현했고 공수 산정과 일정 협의, 네이버 개발팀과의 소통을 직접 맡았습니다.",
        impact: "i-award 최우수상 수상.",
        link: "/tech/whale-browser",
      },
      {
        title: "배틀그라운드 공식사이트 구축 — i-award 대상",
        action: "2인 팀에서 UI 개발을 총괄했습니다. 공수와 일정을 직접 산정했고 국문, 영문 다국어 대응에서 영문 화면 검증을 맡았습니다.",
        impact: "i-award 대상 수상.",
        link: "/tech/battlegrounds",
      },
      {
        title: "고객사 요구사항 조율과 팀 업무 관리",
        action: "약 3년간 팀장으로 고객사의 요구사항을 확인하고 작업 범위와 일정을 조율했습니다. 공수를 산정하고 팀원에게 업무를 배분하는 일도 맡았습니다.",
        impact: "UI 개발과 함께 팀의 진행 상황과 결과물의 품질을 관리했습니다. 프로젝트에서 요구하는 범위와 일정을 고객사, 팀원과 맞추는 역할을 맡았습니다.",
        link: null,
      },
    ],
  },
];

export default function CareerPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-12 sm:py-16">

      {/* Heading */}
      <div className="mb-10 sm:mb-12">
        <p className="font-mono text-xs text-[var(--color-muted)] mb-2">Career</p>
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight">김성재</h1>
        <p className="mt-2 text-sm text-[var(--color-muted)]">
          서비스 개발과 운영
        </p>
      </div>

      {/* 소개 */}
      <section className="mb-10 sm:mb-12">
        <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest text-[var(--color-muted)]">About</h2>
        <div className="space-y-3 text-sm text-[var(--color-muted)] leading-relaxed">
          {profileIntroduction.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </section>

      {/* 경력 */}
      <section className="mb-10 sm:mb-12">
        <h2 className="mb-4 sm:mb-6 text-xs font-semibold uppercase tracking-widest text-[var(--color-muted)]">Experience</h2>
        <div className="space-y-8 sm:space-y-10">
          {careers.map((career) => (
            <div key={career.company} className="border-l border-[var(--color-border)] pl-4 sm:pl-5">
              <div className="flex flex-col gap-0.5 mb-3">
                <span className="font-mono text-xs text-[var(--color-muted)]">{career.period}</span>
                <h3 className="text-sm font-semibold">{career.company} / {career.team}</h3>
                <span className="text-xs text-[var(--color-muted)]">{career.role}</span>
              </div>
              <p className="text-sm text-[var(--color-muted)] leading-relaxed mb-4 sm:mb-5">{career.summary}</p>

              {/* Top 3 Achievements */}
              <div className="space-y-3 sm:space-y-4">
                {career.achievements.map((ach) => (
                  <div key={ach.title} className="rounded-lg border border-[var(--color-border)] p-4">
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="text-sm font-semibold break-keep">{ach.title}</h4>
                      {ach.link && (
                        <Link
                          href={ach.link}
                          className="shrink-0 text-xs text-[var(--color-muted)] hover:text-[var(--color-foreground)] transition-colors min-h-[44px] flex items-center"
                        >
                          자세히 →
                        </Link>
                      )}
                    </div>
                    <div className="mt-3 space-y-2">
                      <div>
                        <span className="text-[10px] font-semibold text-[var(--color-muted)]">맡은 일과 판단</span>
                        <p className="text-xs leading-relaxed text-[var(--color-muted)] mt-0.5">{ach.action}</p>
                      </div>
                      <div>
                        <span className="text-[10px] font-semibold text-[var(--color-muted)]">적용과 확인</span>
                        <p className="text-xs leading-relaxed text-[var(--color-muted)] mt-0.5">{ach.impact}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-12 border-t border-[var(--color-border)] pt-8">
        <h2 className="mb-5 text-sm font-semibold">최근 프로젝트</h2>
        <h3 className="text-sm font-semibold">{currentProject.title}</h3>
        <p className="mt-2 text-xs text-[var(--color-muted)]">{currentProject.role} | {currentProject.period}</p>
        <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">{currentProject.summary}</p>
        <Link href="/products#service-operations" className="mt-3 inline-flex min-h-11 items-center text-xs underline underline-offset-4">서비스 운영 도구와 사례 보기</Link>
        <h3 className="mt-5 text-sm font-semibold">베이비픽 | 개인 프로젝트</h3>
        <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">{babyPickSummary}</p>
        <h3 className="mt-5 text-sm font-semibold">AI 에이전트 작업 인계 | 개인 작업 환경</h3>
        <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
          Obsidian 작업 문서에 결정, 수정 범위, 검증 결과와 미확인 항목을 남겨 Codex와 Claude Code가 같은 기준으로 구현과 검토를 이어가도록 구성했습니다.
        </p>
        <Link href="/tech/ai-agent-handoff" className="mt-3 inline-flex min-h-11 items-center text-xs underline underline-offset-4">작업 인계와 재검증 사례 보기</Link>
      </section>

      {/* Projects 링크 */}
      <section>
        <div className="mb-4 sm:mb-6 flex items-center justify-between">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-[var(--color-muted)]">
            Projects
          </h2>
          <Link href="/products" className="text-xs text-[var(--color-muted)] hover:text-[var(--color-foreground)] transition-colors min-h-[44px] flex items-center">
            전체 보기 →
          </Link>
        </div>
        <Link
          href="/products"
          className="group block rounded-lg border border-[var(--color-border)] p-4 sm:p-5 transition-colors hover:border-[var(--color-foreground)]"
        >
          <h3 className="text-sm font-semibold group-hover:text-[var(--color-foreground)]">
            프로젝트와 AI 활용 기록
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[var(--color-muted)]">
            직접 만든 도구와 서비스에서 구현한 범위, 확인한 결과와 아직 해결하지 못한 한계를 볼 수 있습니다.
          </p>
        </Link>
      </section>

    </div>
  );
}
