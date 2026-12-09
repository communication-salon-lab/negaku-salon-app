import React from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { FEEDBACK_FORM_URL } from "../constants/links";

const Section = ({ title, children }) => (
  <section className="mb-10 md:mb-16 animate-fade-in-bottom">
    <h2 className="text-xl md:text-2xl lg:text-3xl font-bold mb-6 text-GreenDark">{title}</h2>
    <div className="space-y-3 break-words">{children}</div>
  </section>
);

const FeedbackLink = () => (
  <a
    href={FEEDBACK_FORM_URL}
    target="_blank"
    rel="noopener noreferrer"
    className="link text-GreenDark hover:text-Olive"
  >
    目安箱
  </a>
);

const PrivacyPage = () => {
  return (
    <>
      <Helmet>
        <title>個人情報の取り扱い｜専修大学ネットワーク情報学部 コミュニケーションサロンラボ</title>
        <meta
          name="description"
          content="コミュニケーションサロンラボにおける個人情報の取り扱いについて。混雑状況の計測に使用しているカメラでは、人数のカウント数とタイムスタンプのみを保存しています。"
        />
        <link rel="canonical" href="https://communication-salon.com/privacy" />
      </Helmet>
      <div className="p-5 lg:p-10 pt-24 bg-Beige text-left font-sans">
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-2 text-center text-GreenDark animate-fade-in-fwd">
          個人情報の取り扱い
        </h1>

        <div className="breadcrumbs text-sm mb-8 animate-fade-in-fwd">
          <ul>
            <li><Link to="/">ホーム</Link></li>
            <li>個人情報の取り扱い</li>
          </ul>
        </div>

        <div className="max-w-4xl mx-auto text-base md:text-lg">
          <p className="mb-10 md:mb-16 break-words animate-fade-in-bottom">
            専修大学ネットワーク情報学部 コミュニケーションサロンラボ（以下「当ラボ」）は、
            コミュニケーションサロンおよび本ウェブサイトの運営にあたり、利用者の皆さまのプライバシーに配慮し、
            以下のとおり情報を取り扱います。
          </p>

          <Section title="1. カメラによる混雑状況の計測">
            <p>
              サロンの混雑状況をお知らせするため、サロン内にカメラを設置し、在室している人数を計測しています。
              カメラで保存している情報は、次の2つだけです。
            </p>
            <ul className="list-disc list-inside">
              <li>人数のカウント数</li>
              <li>計測した日時（タイムスタンプ）</li>
            </ul>
            <p>
              映像や画像は保存していません。保存しているのは人数と日時のみのため、保存された情報から個人が特定されることはありません。
            </p>
            <p>
              計測結果は、本サイトの「現在の混雑状況」や「時限ごとの平均人数」の表示に利用しています。
            </p>
          </Section>

          <Section title="2. 目安箱">
            <p>
              <FeedbackLink />
              （Googleフォーム）にお寄せいただいたご意見・ご要望は、サロンの運営改善のために利用します。
              投稿内容に個人情報が含まれる場合も、ご意見への対応以外の目的には利用しません。
            </p>
            <p>
              目安箱はGoogle LLCが提供するGoogleフォームを利用しており、フォームの利用にはGoogleのプライバシーポリシーが適用されます。
            </p>
          </Section>

          <Section title="3. アクセス解析ツールについて">
            <p>
              本サイトでは、利用状況を把握するためにGoogle アナリティクスを利用しています。
              Google アナリティクスはCookieを使用してアクセス情報を収集しますが、個人を特定する情報は含まれません。
              Cookieはブラウザの設定で無効にすることができます。
            </p>
            <p>
              詳しくは
              <a
                href="https://policies.google.com/technologies/partner-sites?hl=ja"
                target="_blank"
                rel="noopener noreferrer"
                className="link text-GreenDark hover:text-Olive"
              >
                Googleのサービスを使用するサイトやアプリから収集した情報のGoogleによる使用
              </a>
              をご覧ください。
            </p>
          </Section>

          <Section title="4. 第三者への提供">
            <p>法令に基づく場合を除き、取得した情報を第三者に提供することはありません。</p>
          </Section>

          <Section title="5. 本ページの変更">
            <p>
              本ページの内容は、必要に応じて変更することがあります。変更後の内容は、本ページに掲載した時点から適用されます。
            </p>
          </Section>

          <Section title="6. お問い合わせ">
            <p>
              個人情報の取り扱いに関するお問い合わせは、
              <FeedbackLink />
              からお寄せください。
            </p>
          </Section>

          <p className="text-right text-sm text-GreenDark/80">2026年12月9日 制定</p>
        </div>
      </div>
    </>
  );
};

export default PrivacyPage;
