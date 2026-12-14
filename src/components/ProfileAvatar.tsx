import { UserRound } from 'lucide-react';

type ProfileAvatarProps = {
  photoSrc?: string | null;
  name: string;
  shortName: string;
  markSrc: string;
  size?: 'sm' | 'lg';
};

export function ProfileAvatar({
  photoSrc,
  name,
  shortName,
  markSrc,
  size = 'lg',
}: ProfileAvatarProps) {
  return (
    <div
      className={`profile-avatar-frame ${size} ${photoSrc ? 'has-photo' : ''}`}
      aria-label={`${name} profile avatar`}
    >
      {photoSrc ? (
        <img
          src={photoSrc}
          alt={`${name} profile portrait`}
          className="profile-avatar-img"
        />
      ) : (
        <div className="profile-avatar-emblem" aria-hidden="true">
          <div className="emblem-glow" />
          <UserRound className="emblem-person" strokeWidth={1.35} />
          <span className="emblem-monogram">{shortName}</span>
          <img src={markSrc} alt="" className="emblem-lotus" width={20} height={20} />
        </div>
      )}
      <span className="profile-online-dot" title="Available for internships" aria-hidden="true" />
    </div>
  );
}
