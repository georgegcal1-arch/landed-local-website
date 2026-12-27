type Player = { seekTo: (seconds: number, allowSeekAhead: boolean) => void; playVideo: () => void };
type Youtube = { Player: new (element: HTMLElement, options: { events: { onReady: (event: { target: Player }) => void } }) => Player };
type VideoWindow = Window & { YT?: Youtube; onYouTubeIframeAPIReady?: () => void };
let youtubePromise: Promise<Youtube> | undefined;

function loadYoutube() {
  return youtubePromise ??= new Promise<Youtube>((resolve, reject) => {
    const videoWindow = window as VideoWindow;
    if (videoWindow.YT?.Player) { resolve(videoWindow.YT); return; }
    const previous = videoWindow.onYouTubeIframeAPIReady;
    videoWindow.onYouTubeIframeAPIReady = () => {
      previous?.();
      if (videoWindow.YT) resolve(videoWindow.YT);
    };
    const script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    script.onerror = () => { youtubePromise = undefined; reject(new Error("YouTube could not load. Use the link below the video.")); };
    document.head.appendChild(script);
  });
}

document.querySelectorAll<HTMLElement>("[data-precall-video]").forEach((block) => {
  const videoId = block.dataset.videoId;
  const screen = block.querySelector<HTMLElement>("[data-video-screen]");
  const title = block.dataset.videoTitle || "Before our call";
  const poster = block.querySelector<HTMLButtonElement>("[data-video-play]");
  const thumbnail = block.querySelector<HTMLImageElement>("[data-video-thumbnail]");
  if (!videoId || !screen || !poster || !thumbnail) return;
  const fallback = () => {
    if (thumbnail.dataset.fallback) return;
    thumbnail.dataset.fallback = "true";
    thumbnail.src = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
  };
  thumbnail.addEventListener("error", () => {
    if (thumbnail.dataset.fallback) {
      thumbnail.hidden = true;
      thumbnail.alt = "Video thumbnail unavailable";
      return;
    }
    fallback();
  });
  // YouTube sometimes returns its small missing-image graphic with HTTP 200.
  thumbnail.addEventListener("load", () => { if (thumbnail.naturalWidth < 480) fallback(); });
  if (thumbnail.complete && thumbnail.naturalWidth < 480) fallback();
  let player: Player | undefined;
  let iframe: HTMLIFrameElement | undefined;
  let pendingSeconds = 0;
  const play = (seconds: number) => {
    pendingSeconds = seconds;
    if (player) { player.seekTo(seconds, true); player.playVideo(); return; }
    if (iframe) return; // onReady consumes the most recent chapter, not the first click.
    iframe = document.createElement("iframe");
    iframe.title = `${title} video`;
    iframe.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    iframe.allowFullscreen = true;
    iframe.src = `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&playsinline=1&enablejsapi=1&autoplay=1&start=${seconds}&origin=${encodeURIComponent(window.location.origin)}`;
    screen.appendChild(iframe);
    poster.hidden = true;
    iframe.focus();
    void loadYoutube().then((youtube) => {
      new youtube.Player(iframe!, { events: { onReady: ({ target }) => {
        player = target;
        player.seekTo(pendingSeconds, true);
        player.playVideo();
      } } });
    }).catch((error: unknown) => console.warn(error));
  };
  poster.addEventListener("click", () => play(0));
  block.querySelectorAll<HTMLButtonElement>("[data-video-seek]").forEach((chapter) => {
    chapter.addEventListener("click", () => play(Number(chapter.dataset.videoSeek)));
  });
});

export {};
