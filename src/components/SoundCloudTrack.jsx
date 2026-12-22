// SoundCloud embed on desktop; on phones SoundCloud's player covers
// itself with a "Play on SoundCloud" overlay and hides the artwork,
// so mobile gets an artwork card that hot-links to the track instead.
export function SoundCloudTrack(props) {
  const player = `https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/${props.track}&color=%23ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true&visual=false`;
  const trackUrl = `https://soundcloud.com/banfieldd/${props.slug}`;
  return (
    <>
      <a href={trackUrl} target="_blank" rel="noreferrer"
        class="md:hidden flex items-center gap-4 rounded-xl bg-white/95 text-left p-3 shadow">
        <img src={props.artwork} alt={`${props.title} artwork`}
          class="w-20 h-20 rounded-lg object-cover shrink-0" loading="lazy" />
        <span class="min-w-0">
          <span class="block font-bold text-gray-900 truncate">{props.title}</span>
          <span class="block text-sm text-gray-600">Danny Banfield</span>
          <span class="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-[#ff5500]">
            <span aria-hidden="true">▶</span> Listen on SoundCloud
          </span>
        </span>
      </a>
      <div class="hidden md:block">
        <iframe width="100%" height="166" scrolling="no" frameborder="no" allow="autoplay"
          title={`${props.title} on SoundCloud`} src={player}></iframe>
        <div style="font-size: 10px; color: #cccccc; line-break: anywhere; word-break: normal; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; font-family: Interstate, Lucida Grande, Lucida Sans Unicode, Lucida Sans, Garuda, Verdana, Tahoma, sans-serif; font-weight: 100;">
          <a href="https://soundcloud.com/banfieldd" title="Danny Banfield" target="_blank" rel="noreferrer" style="color: #cccccc; text-decoration: none;">Danny Banfield</a>
          {" · "}
          <a href={trackUrl} title={props.title} target="_blank" rel="noreferrer" style="color: #cccccc; text-decoration: none;">{props.title}</a>
        </div>
      </div>
    </>
  );
}
