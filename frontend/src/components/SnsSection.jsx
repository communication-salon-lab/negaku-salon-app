import React, { useEffect, useRef } from 'react';
import { X_POST_URLS, TIKTOK_VIDEO_URLS } from '../constants/snsPosts';

const X_WIDGET_SRC = 'https://platform.twitter.com/widgets.js';

// X のウィジェットは twitter.com の URL を前提にしているので、x.com の URL を変換して渡す
const toWidgetUrl = (url) => url.replace(/^https?:\/\/(www\.)?x\.com\//, 'https://twitter.com/');

// TikTok の動画 URL から動画 ID を取り出す
const TIKTOK_VIDEO_IDS = TIKTOK_VIDEO_URLS.map((url) => url.match(/\/video\/(\d+)/)?.[1]).filter(Boolean);

const SnsSection = () => {
  const xPostsRef = useRef(null);

  useEffect(() => {
    // Xウィジェットスクリプトの読み込み
    // 初回は読み込み完了時にページ内のポストを自動で描画する。
    // ページ遷移で戻ってきたときはスクリプトが読み込み済みなので、明示的に描画し直す
    if (X_POST_URLS.length === 0) return;
    if (!document.querySelector(`script[src="${X_WIDGET_SRC}"]`)) {
      const xScript = document.createElement('script');
      xScript.src = X_WIDGET_SRC;
      xScript.async = true;
      xScript.charset = 'utf-8';
      document.body.appendChild(xScript);
    } else if (window.twttr?.widgets) {
      window.twttr.widgets.load(xPostsRef.current);
    }
  }, []);

  return (
    <div className="bg-gradient-to-br from-Beige via-white to-Beige p-5 lg:p-10 mb-10 md:mb-16 animate-fade-in-bottom">
      <div className="text-center mb-8">
        <h2 className="text-responsive-xl font-bold gradient-text mb-3 animate-slide-in-left">
          SNS最新情報
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-Olive to-GreenDark mx-auto rounded-full"></div>
        <p className="text-gray-600 mt-4 text-responsive-base">
          サロンの日々の活動をSNSでチェック
        </p>
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* X (Twitter) セクション */}
          <div className="group relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-gray-600 to-black rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative bg-white rounded-2xl shadow-large hover-lift p-6 h-full">
              {/* ヘッダー */}
              <div className="flex items-center gap-3 mb-4 pb-4 border-b-2 border-gray-200">
                <div className="p-2 bg-black rounded-full">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    className="fill-current text-white">
                    <path d="M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z"></path>
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-800">X (Twitter)</h3>
                  <p className="text-sm text-gray-500">@negaku_salon</p>
                </div>
              </div>
              
              {/* X ポストの埋め込み（表示するポストは constants/snsPosts.js で指定。読み込めない場合は中のリンクが表示される） */}
              {X_POST_URLS.length > 0 ? (
                <div ref={xPostsRef} className="overflow-y-auto max-h-[480px] rounded-lg">
                  {X_POST_URLS.map((url) => (
                    <div key={url}>
                      <blockquote
                        className="twitter-tweet"
                        data-lang="ja"
                        data-dnt="true"
                        data-conversation="none"
                        data-align="center"
                      >
                        <a href={toWidgetUrl(url)}>Xでポストを見る</a>
                      </blockquote>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-gray-500 py-8">最新のポストはXでご覧ください</p>
              )}
              <div className="text-center mt-4">
                <a
                  href="https://x.com/negaku_salon"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-black text-white rounded-full font-medium hover:bg-gray-800 transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" className="fill-current">
                    <path d="M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z"></path>
                  </svg>
                  Xで開く
                </a>
              </div>
            </div>
          </div>

          {/* Instagram セクション */}
          <div className="group relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative bg-white rounded-2xl shadow-large hover-lift p-6 h-full">
              {/* ヘッダー */}
              <div className="flex items-center gap-3 mb-4 pb-4 border-b-2 border-pink-100">
                <div className="p-2 bg-gradient-to-br from-purple-500 via-pink-500 to-red-500 rounded-full">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 503.84 503.84"
                    className="fill-current text-white">
                    <path d="M256,49.47c67.27,0,75.23.26,101.8,1.47,24.56,1.12,37.9,5.22,46.78,8.67a78,78,0,0,1,29,18.85,78,78,0,0,1,18.85,29c3.45,8.88,7.55,22.22,8.67,46.78,1.21,26.57,1.47,34.53,1.47,101.8s-.26,75.23-1.47,101.8c-1.12,24.56-5.22,37.9-8.67,46.78a83.51,83.51,0,0,1-47.81,47.81c-8.88,3.45-22.22,7.55-46.78,8.67-26.56,1.21-34.53,1.47-101.8,1.47s-75.24-.26-101.8-1.47c-24.56-1.12-37.9-5.22-46.78-8.67a78,78,0,0,1-29-18.85,78,78,0,0,1-18.85-29c-3.45-8.88-7.55-22.22-8.67-46.78-1.21-26.57-1.47-34.53-1.47-101.8s.26-75.23,1.47-101.8c1.12-24.56,5.22-37.9,8.67-46.78a78,78,0,0,1,18.85-29,78,78,0,0,1,29-18.85c8.88-3.45,22.22-7.55,46.78-8.67,26.57-1.21,34.53-1.47,101.8-1.47m0-45.39c-68.42,0-77,.29-103.87,1.52S107,11.08,91,17.3A123.68,123.68,0,0,0,46.36,46.36,123.68,123.68,0,0,0,17.3,91c-6.22,16-10.48,34.34-11.7,61.15S4.08,187.58,4.08,256s.29,77,1.52,103.87S11.08,405,17.3,421a123.68,123.68,0,0,0,29.06,44.62A123.52,123.52,0,0,0,91,494.69c16,6.23,34.34,10.49,61.15,11.71s35.45,1.52,103.87,1.52,77-.29,103.87-1.52S405,500.92,421,494.69A128.74,128.74,0,0,0,494.69,421c6.23-16,10.49-34.34,11.71-61.15s1.52-35.45,1.52-103.87-.29-77-1.52-103.87S500.92,107,494.69,91a123.52,123.52,0,0,0-29.05-44.62A123.68,123.68,0,0,0,421,17.3c-16-6.22-34.34-10.48-61.15-11.7S324.42,4.08,256,4.08Z" transform="translate(-4.08 -4.08)"/>
                    <path d="M256,126.64A129.36,129.36,0,1,0,385.36,256,129.35,129.35,0,0,0,256,126.64ZM256,340a84,84,0,1,1,84-84A84,84,0,0,1,256,340Z" transform="translate(-4.08 -4.08)"/>
                    <circle cx="386.4" cy="117.44" r="30.23"/>
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-800">Instagram</h3>
                  <p className="text-sm text-gray-500">@negaku_salon</p>
                </div>
              </div>
              
              {/* Instagram埋め込み */}
              <div className="overflow-hidden max-h-[500px]">
                <iframe
                  src="https://www.instagram.com/negaku_salon/embed"
                  width="100%"
                  height="480"
                  frameBorder="0"
                  scrolling="no"
                  allowTransparency="true"
                  className="rounded-lg"
                  title="Instagram Profile"
                ></iframe>
              </div>
            </div>
          </div>

          {/* TikTok セクション */}
          <div className="group relative md:col-span-2 lg:col-span-1">
            <div className="absolute -inset-1 bg-gradient-to-r from-black via-gray-800 to-black rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative bg-white rounded-2xl shadow-large hover-lift p-6 h-full">
              {/* ヘッダー */}
              <div className="flex items-center gap-3 mb-4 pb-4 border-b-2 border-gray-200">
                <div className="p-2 bg-black rounded-full">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    className="fill-current text-white">
                    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-800">TikTok</h3>
                  <p className="text-sm text-gray-500">@negaku_salon</p>
                </div>
              </div>
              
              {/* TikTok 動画の埋め込み（表示する動画は constants/snsPosts.js で指定。TikTok 公式の埋め込みプレーヤーを使用） */}
              {TIKTOK_VIDEO_IDS.length > 0 ? (
                <div className="overflow-y-auto max-h-[480px] rounded-lg space-y-4">
                  {TIKTOK_VIDEO_IDS.map((id) => (
                    <iframe
                      key={id}
                      src={`https://www.tiktok.com/player/v1/${id}?description=1&music_info=1&rel=0`}
                      title="TikTok動画"
                      className="block w-full max-w-[325px] aspect-[9/16] mx-auto rounded-lg"
                      allow="encrypted-media; fullscreen; picture-in-picture"
                      allowFullScreen
                      loading="lazy"
                    />
                  ))}
                </div>
              ) : (
                <p className="text-center text-gray-500 py-8">最新の動画はTikTokでご覧ください</p>
              )}
              <div className="text-center mt-4">
                <a
                  href="https://www.tiktok.com/@negaku_salon"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-black text-white rounded-full font-medium hover:bg-gray-800 transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" className="fill-current">
                    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
                  </svg>
                  TikTokで開く
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* フォローボタンセクション */}
        <div className="mt-12 text-center">
          <div className="inline-flex flex-wrap justify-center gap-4 p-6 bg-white rounded-2xl shadow-large">
            <a
              href="https://x.com/negaku_salon"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 px-6 py-3 bg-black text-white rounded-xl font-medium shadow-medium hover:shadow-glow transition-all duration-300 hover:scale-105"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" className="fill-current">
                <path d="M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z"></path>
              </svg>
              <span>フォロー</span>
            </a>
            
            <a
              href="https://www.instagram.com/negaku_salon/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-white rounded-xl font-medium shadow-medium hover:shadow-glow transition-all duration-300 hover:scale-105"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 503.84 503.84" className="fill-current">
                <path d="M256,49.47c67.27,0,75.23.26,101.8,1.47,24.56,1.12,37.9,5.22,46.78,8.67a78,78,0,0,1,29,18.85,78,78,0,0,1,18.85,29c3.45,8.88,7.55,22.22,8.67,46.78,1.21,26.57,1.47,34.53,1.47,101.8s-.26,75.23-1.47,101.8c-1.12,24.56-5.22,37.9-8.67,46.78a83.51,83.51,0,0,1-47.81,47.81c-8.88,3.45-22.22,7.55-46.78,8.67-26.56,1.21-34.53,1.47-101.8,1.47s-75.24-.26-101.8-1.47c-24.56-1.12-37.9-5.22-46.78-8.67a78,78,0,0,1-29-18.85,78,78,0,0,1-18.85-29c-3.45-8.88-7.55-22.22-8.67-46.78-1.21-26.57-1.47-34.53-1.47-101.8s.26-75.23,1.47-101.8c1.12-24.56,5.22-37.9,8.67-46.78a78,78,0,0,1,18.85-29,78,78,0,0,1,29-18.85c8.88-3.45,22.22-7.55,46.78-8.67,26.57-1.21,34.53-1.47,101.8-1.47m0-45.39c-68.42,0-77,.29-103.87,1.52S107,11.08,91,17.3A123.68,123.68,0,0,0,46.36,46.36,123.68,123.68,0,0,0,17.3,91c-6.22,16-10.48,34.34-11.7,61.15S4.08,187.58,4.08,256s.29,77,1.52,103.87S11.08,405,17.3,421a123.68,123.68,0,0,0,29.06,44.62A123.52,123.52,0,0,0,91,494.69c16,6.23,34.34,10.49,61.15,11.71s35.45,1.52,103.87,1.52,77-.29,103.87-1.52S405,500.92,421,494.69A128.74,128.74,0,0,0,494.69,421c6.23-16,10.49-34.34,11.71-61.15s1.52-35.45,1.52-103.87-.29-77-1.52-103.87S500.92,107,494.69,91a123.52,123.52,0,0,0-29.05-44.62A123.68,123.68,0,0,0,421,17.3c-16-6.22-34.34-10.48-61.15-11.7S324.42,4.08,256,4.08Z" transform="translate(-4.08 -4.08)"/>
                <path d="M256,126.64A129.36,129.36,0,1,0,385.36,256,129.35,129.35,0,0,0,256,126.64ZM256,340a84,84,0,1,1,84-84A84,84,0,0,1,256,340Z" transform="translate(-4.08 -4.08)"/>
                <circle cx="386.4" cy="117.44" r="30.23"/>
              </svg>
              <span>フォロー</span>
            </a>
            
            <a
              href="https://www.tiktok.com/@negaku_salon"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 px-6 py-3 bg-black text-white rounded-xl font-medium shadow-medium hover:shadow-glow transition-all duration-300 hover:scale-105"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" className="fill-current">
                <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
              </svg>
              <span>フォロー</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SnsSection;

