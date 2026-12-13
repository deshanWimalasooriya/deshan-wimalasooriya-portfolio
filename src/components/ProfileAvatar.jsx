import { useEffect, useState } from 'react';

export default function ProfileAvatar({
  profile,
  className = 'h-20 w-20 rounded-2xl',
  initialsClassName = 'text-xl',
}) {
  const [imgFailed, setImgFailed] = useState(false);

  const avatarUrl = (profile?.avatarUrl || '').trim();
  const posX = profile?.avatarPositionX ?? 50;
  const posY = profile?.avatarPositionY ?? 50;
  const zoom = profile?.avatarZoom ?? 1;

  useEffect(() => {
    setImgFailed(false);
  }, [avatarUrl]);

  if (!avatarUrl || imgFailed) {
    return (
      <div
        className={`flex shrink-0 items-center justify-center bg-[#0F172A] font-mono font-bold tracking-tighter text-[#F8FAFC] dark:ring-1 dark:ring-[#334155] ${initialsClassName} ${className}`}
        role="img"
        aria-label={`Engineering emblem for ${profile?.fullName || 'Deshan Wimalasooriya'}`}
      >
        &lt;DW/&gt;
      </div>
    );
  }

  return (
    <div
      className={`shrink-0 overflow-hidden border border-[#E2E8F0] bg-slate-100 dark:border-[#334155] dark:bg-slate-900 ${className}`}
    >
      <img
        src={avatarUrl}
        alt={profile?.fullName || 'Deshan Wimalasooriya'}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="h-full w-full select-none object-cover"
        style={{
          objectPosition: `${posX}% ${posY}%`,
          transform: `scale(${zoom})`,
          transformOrigin: `${posX}% ${posY}%`,
        }}
      />
    </div>
  );
}
